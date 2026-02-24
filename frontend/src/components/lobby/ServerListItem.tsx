import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Map, Zap } from 'lucide-react';
import type { GameServerView } from '../../backend';

interface ServerListItemProps {
  server: GameServerView;
}

export default function ServerListItem({ server }: ServerListItemProps) {
  const navigate = useNavigate();
  const isFull = server.playerCount >= server.maxPlayers;

  const handleJoin = () => {
    navigate({ to: '/game/$serverId', params: { serverId: server.id } });
  };

  return (
    <Card className="hover:border-primary/50 transition-colors">
      <CardContent className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold">{server.name}</h3>
              <Badge variant={isFull ? 'destructive' : 'default'}>{isFull ? 'Full' : 'Available'}</Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>
                  {server.playerCount.toString()}/{server.maxPlayers.toString()}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Map className="h-4 w-4" />
                <span>{server.mapType}</span>
              </div>
              <div className="flex items-center gap-1">
                <Zap className="h-4 w-4" />
                <span>{server.difficulty}</span>
              </div>
            </div>
          </div>
          <Button onClick={handleJoin} disabled={isFull} size="lg">
            {isFull ? 'Server Full' : 'Join Server'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
