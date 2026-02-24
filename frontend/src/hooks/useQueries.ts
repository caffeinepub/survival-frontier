import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Principal } from '@dfinity/principal';
import type { GameServerView, UserProfile } from '../backend';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useFetchActiveGameServers() {
  const { actor, isFetching } = useActor();

  return useQuery<GameServerView[]>({
    queryKey: ['gameServers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.fetchActiveGameServers();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000, // Refresh every 5 seconds
  });
}

export function useCreateGameServer() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      difficulty,
      mapType,
      playerId,
    }: {
      name: string;
      difficulty: string;
      mapType: string;
      playerId: Principal;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createGameServer(name, difficulty, mapType, playerId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gameServers'] });
    },
  });
}

export function useCreatePlayerProfile() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({ name, gameServerId }: { name: string; gameServerId: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createPlayerProfile(name, gameServerId);
    },
  });
}

export function useCraftItem() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({
      recipeIngredients,
      gameServerId,
      itemType,
    }: {
      recipeIngredients: bigint[];
      gameServerId: string;
      itemType: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.craftItem(recipeIngredients, gameServerId, itemType);
    },
  });
}
