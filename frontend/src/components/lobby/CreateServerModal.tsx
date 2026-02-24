import { useState } from 'react';
import { useCreateGameServer } from '../../hooks/useQueries';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

interface CreateServerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateServerModal({ open, onOpenChange }: CreateServerModalProps) {
  const { identity } = useInternetIdentity();
  const createServer = useCreateGameServer();
  const [name, setName] = useState('');
  const [difficulty, setDifficulty] = useState('Normal');
  const [mapType, setMapType] = useState('Forest');

  const handleCreate = async () => {
    if (!name.trim()) {
      toast.error('Please enter a server name');
      return;
    }

    if (!identity) {
      toast.error('You must be logged in to create a server');
      return;
    }

    try {
      await createServer.mutateAsync({
        name: name.trim(),
        difficulty,
        mapType,
        playerId: identity.getPrincipal(),
      });
      toast.success('Server created successfully!');
      onOpenChange(false);
      setName('');
      setDifficulty('Normal');
      setMapType('Forest');
    } catch (error) {
      console.error('Failed to create server:', error);
      toast.error('Failed to create server');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Server</DialogTitle>
          <DialogDescription>Set up a new game server for you and other players to join.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="server-name">Server Name</Label>
            <Input
              id="server-name"
              placeholder="My Survival Server"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="difficulty">Difficulty</Label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger id="difficulty">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Easy">Easy</SelectItem>
                <SelectItem value="Normal">Normal</SelectItem>
                <SelectItem value="Hard">Hard</SelectItem>
                <SelectItem value="Extreme">Extreme</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="map-type">Map Type</Label>
            <Select value={mapType} onValueChange={setMapType}>
              <SelectTrigger id="map-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Forest">Forest</SelectItem>
                <SelectItem value="Plains">Plains</SelectItem>
                <SelectItem value="Mountains">Mountains</SelectItem>
                <SelectItem value="Mixed">Mixed Biomes</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleCreate} disabled={createServer.isPending} className="w-full">
            {createServer.isPending ? 'Creating...' : 'Create Server'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
