import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type PlayerId = Principal;
export type Time = bigint;
export type GameServerId = string;
export interface Recipe {
    ingredients: Array<bigint>;
}
export type ServerId = string;
export interface GameServerView {
    id: ServerId;
    recipes: Array<Recipe>;
    mapType: string;
    difficulty: string;
    inventory: Array<bigint>;
    name: string;
    playerCount: bigint;
    isActive: boolean;
    players: Array<PlayerId>;
    lastActive: Time;
    maxPlayers: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    craftItem(recipeIngredients: Array<bigint>, gameServerId: GameServerId, itemType: bigint): Promise<void>;
    createGameServer(name: string, difficulty: string, mapType: string, playerId: PlayerId): Promise<ServerId>;
    createPlayerProfile(name: string, gameServerId: ServerId): Promise<void>;
    fetchActiveGameServers(): Promise<Array<GameServerView>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
