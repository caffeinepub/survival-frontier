import { useState } from 'react';
import AuthGuard from '../components/auth/AuthGuard';
import GameServerLobby from '../components/lobby/GameServerLobby';
import CreateServerModal from '../components/lobby/CreateServerModal';
import LoginButton from '../components/auth/LoginButton';
import ProfileSetupModal from '../components/auth/ProfileSetupModal';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function LobbyPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <AuthGuard>
      <ProfileSetupModal />
      <div className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5">
        <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src="/assets/generated/hero-banner.dim_1200x400.png"
                alt="Survival Frontier"
                className="h-12 w-auto object-contain rounded"
              />
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-tight">Survival Frontier</h1>
                <p className="text-sm text-muted-foreground">Multiplayer Survival Game</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={() => setIsCreateModalOpen(true)} size="lg" className="gap-2">
                <Plus className="h-5 w-5" />
                Create Server
              </Button>
              <LoginButton />
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <GameServerLobby />
        </main>

        <CreateServerModal open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen} />
      </div>
    </AuthGuard>
  );
}
