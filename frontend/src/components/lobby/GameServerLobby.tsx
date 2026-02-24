import { useFetchActiveGameServers } from '../../hooks/useQueries';
import ServerListItem from './ServerListItem';
import ServerFilters from './ServerFilters';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Server } from 'lucide-react';
import type { GameServerView } from '../../backend';

export default function GameServerLobby() {
  const { data: servers, isLoading } = useFetchActiveGameServers();
  const [filters, setFilters] = useState({
    difficulty: 'all',
    mapType: 'all',
    availability: 'all',
  });

  const filteredServers = servers?.filter((server) => {
    if (filters.difficulty !== 'all' && server.difficulty !== filters.difficulty) return false;
    if (filters.mapType !== 'all' && server.mapType !== filters.mapType) return false;
    if (filters.availability === 'available' && server.playerCount >= server.maxPlayers) return false;
    if (filters.availability === 'full' && server.playerCount < server.maxPlayers) return false;
    return true;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-5 w-5" />
            Game Servers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ServerFilters filters={filters} onFiltersChange={setFilters} />
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {filteredServers && filteredServers.length > 0 ? (
          filteredServers.map((server) => <ServerListItem key={server.id} server={server} />)
        ) : (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <p>No servers found. Create one to start playing!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
