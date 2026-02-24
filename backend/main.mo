import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Authorization "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  type ServerId = Text;
  type PlayerId = Principal;
  type GameServerId = ServerId;

  // Player profile type defintion
  type PlayerProfile = {
    name : Text;
    health : Nat;
    hunger : Nat;
    actionPoints : Nat;
    inventory : [Nat]; // Immutable array for inventory
  };

  // Module for profile comparison
  module PlayerProfile {
    public func compare(profile1 : PlayerProfile, profile2 : PlayerProfile) : Order.Order {
      switch (Text.compare(profile1.name, profile2.name)) {
        case (#equal) { Nat.compare(profile1.health, profile2.health) };
        case (order) { order };
      };
    };

    public func compareByHealth(profile1 : PlayerProfile, profile2 : PlayerProfile) : Order.Order {
      Nat.compare(profile1.health, profile2.health);
    };
  };

  // User profile for authentication
  type UserProfile = {
    name : Text;
  };

  // Crafting Recipe type
  type Recipe = {
    ingredients : [Nat]; // Persistent ingredients array
  };

  module Recipe {
    public func compare(recipe1 : Recipe, recipe2 : Recipe) : Order.Order {
      Nat.compare(recipe1.ingredients.size(), recipe2.ingredients.size());
    };

    public func compareByIngredientCount(recipe1 : Recipe, recipe2 : Recipe) : Order.Order {
      Nat.compare(recipe1.ingredients.size(), recipe2.ingredients.size());
    };
  };

  // Game server definition with persistent arrays
  type GameServer = {
    id : ServerId;
    name : Text;
    maxPlayers : Nat;
    playerCount : Nat;
    isActive : Bool;
    difficulty : Text;
    mapType : Text;
    lastActive : Time.Time;
    recipes : [Recipe];
    inventory : [Nat];
    players : [PlayerId];
  };

  // View type for game server data
  type GameServerView = {
    id : ServerId;
    name : Text;
    maxPlayers : Nat;
    playerCount : Nat;
    isActive : Bool;
    difficulty : Text;
    mapType : Text;
    lastActive : Time.Time;
    recipes : [Recipe];
    inventory : [Nat];
    players : [PlayerId];
  };

  // Module for persistent data structures
  module GameServer {
    public func compare(server1 : GameServer, server2 : GameServer) : Order.Order {
      Nat.compare(server2.playerCount, server1.playerCount);
    };

    public func compareByPlayerCount(server1 : GameServer, server2 : GameServer) : Order.Order {
      Nat.compare(server2.playerCount, server1.playerCount);
    };

    // Function to convert to view type
    public func asView(server : GameServer) : GameServerView {
      {
        id = server.id;
        name = server.name;
        maxPlayers = server.maxPlayers;
        playerCount = server.playerCount;
        isActive = server.isActive;
        difficulty = server.difficulty;
        mapType = server.mapType;
        lastActive = server.lastActive;
        recipes = server.recipes;
        inventory = server.inventory;
        players = server.players;
      };
    };
  };

  // Module for list operations on immutable arrays
  module PersistentList {
    public func addPlayerToArray(array : [PlayerId], player : PlayerId) : [PlayerId] {
      let newArray = array.concat([player]);
      newArray;
    };
  };

  // State management
  var globalIdSeed = 0;
  let gameServers = Map.empty<ServerId, GameServer>();
  let playerProfiles = Map.empty<PlayerId, PlayerProfile>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = Authorization.initState();
  include MixinAuthorization(accessControlState);

  // Helper function to generate IDs
  func generateId() : Nat {
    globalIdSeed += 1;
    globalIdSeed;
  };

  // User profile management (required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not Authorization.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Service functions and game management

  // Game server management
  public shared ({ caller }) func createGameServer(
    name : Text,
    difficulty : Text,
    mapType : Text,
    playerId : PlayerId,
  ) : async ServerId {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create game servers");
    };
    if (caller != playerId and not Authorization.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only create servers for yourself");
    };

    let newId = "server_" # name # difficulty # mapType # generateId().toText();
    let server : GameServer = {
      id = newId;
      name;
      maxPlayers = 100;
      playerCount = 1;
      isActive = true;
      difficulty;
      mapType;
      lastActive = Time.now();
      recipes = [];
      inventory = [];
      players = [playerId];
    };
    gameServers.add(newId, server);
    newId;
  };

  public query ({ caller }) func fetchActiveGameServers() : async [GameServerView] {
    // Accessible to all users including guests to browse servers
    gameServers.values().toArray().sort().map<GameServer, GameServerView>(
      GameServer.asView
    );
  };

  // Player and inventory management
  public shared ({ caller }) func createPlayerProfile(
    name : Text,
    gameServerId : ServerId,
  ) : async () {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create player profiles");
    };

    let newProfile = {
      name;
      health = 100;
      hunger = 100;
      actionPoints = 10;
      inventory = [];
    };

    // Add to player profiles map
    playerProfiles.add(caller, newProfile);

    // Add player to server if exists
    switch (gameServers.get(gameServerId)) {
      case (null) { Runtime.trap("Game server not found") };
      case (?server) {
        let containsPlayer = server.players.values().contains(caller);
        if (not containsPlayer) {
          let updatedPlayers = PersistentList.addPlayerToArray(server.players, caller);
          let updatedServer = {
            id = server.id;
            name = server.name;
            maxPlayers = server.maxPlayers;
            playerCount = server.playerCount + 1;
            isActive = server.isActive;
            difficulty = server.difficulty;
            mapType = server.mapType;
            lastActive = server.lastActive;
            recipes = server.recipes;
            inventory = server.inventory;
            players = updatedPlayers;
          };
          gameServers.add(gameServerId, updatedServer);
        };
      };
    };
  };

  // Crafting and inventory systems
  public shared ({ caller }) func craftItem(
    recipeIngredients : [Nat],
    gameServerId : GameServerId,
    itemType : Nat,
  ) : async () {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can craft items");
    };

    // Verify player is in the game server
    switch (gameServers.get(gameServerId)) {
      case (null) { Runtime.trap("Game server not found") };
      case (?server) {
        let containsPlayer = server.players.values().contains(caller);
        if (not containsPlayer and not Authorization.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Player not in this game server");
        };

        // Validate recipe ingredients and check persistent data structure inventory
        switch (playerProfiles.get(caller)) {
          case (null) { Runtime.trap("Player not found") };
          case (?playerProfile) {
            if (not playerHasIngredients(playerProfile, recipeIngredients)) {
              Runtime.trap("Player does not have all required ingredients");
            };

            // Remove used ingredients and add created item to persistent inventory
            let createdItem = itemType;
            let updatedInventory = playerProfile.inventory.concat([createdItem]);
            let updatedProfile = {
              name = playerProfile.name;
              health = playerProfile.health;
              hunger = playerProfile.hunger;
              actionPoints = playerProfile.actionPoints;
              inventory = updatedInventory;
            };
            playerProfiles.add(caller, updatedProfile);
          };
        };
      };
    };
  };

  func playerHasIngredients(
    player : PlayerProfile,
    ingredients : [Nat],
  ) : Bool {
    ingredients.values().all(
      func(item) {
        player.inventory.values().contains(item);
      }
    );
  };

  func validateCraftRecipe(player : PlayerProfile, ingredients : [Nat]) : Bool {
    playerHasIngredients(player, ingredients);
  };
};
