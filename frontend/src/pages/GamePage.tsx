import { useParams, useNavigate } from '@tanstack/react-router';
import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import Terrain3D from '../components/game/Terrain3D';
import Camera3D from '../components/game/Camera3D';
import SurvivalHUD from '../components/game/SurvivalHUD';
import ActionPointsHUD from '../components/game/ActionPointsHUD';
import InventoryPanel from '../components/game/InventoryPanel';
import CraftingPanel from '../components/game/CraftingPanel';
import TurnManager from '../components/game/TurnManager';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Package, Hammer } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function GamePage() {
  const { serverId } = useParams({ from: '/game/$serverId' });
  const navigate = useNavigate();
  const [activePanel, setActivePanel] = useState<'inventory' | 'crafting' | null>(null);

  return (
    <div className="h-screen w-screen overflow-hidden bg-background flex flex-col">
      {/* Top HUD Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 flex items-start justify-between pointer-events-none">
        <div className="pointer-events-auto">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: '/' })} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Leave Game
          </Button>
        </div>
        <div className="flex flex-col gap-2">
          <SurvivalHUD />
          <ActionPointsHUD />
        </div>
        <TurnManager serverId={serverId} />
      </div>

      {/* 3D Game Canvas */}
      <div className="flex-1 relative">
        <Canvas shadows>
          <Suspense fallback={null}>
            <Camera3D />
            <Terrain3D />
            <ambientLight intensity={0.4} />
            <directionalLight position={[10, 10, 5]} intensity={0.8} castShadow />
          </Suspense>
        </Canvas>
      </div>

      {/* Bottom Panel Controls */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
        <div className="flex gap-2">
          <Button
            variant={activePanel === 'inventory' ? 'default' : 'outline'}
            size="lg"
            onClick={() => setActivePanel(activePanel === 'inventory' ? null : 'inventory')}
            className="gap-2"
          >
            <Package className="h-5 w-5" />
            Inventory
          </Button>
          <Button
            variant={activePanel === 'crafting' ? 'default' : 'outline'}
            size="lg"
            onClick={() => setActivePanel(activePanel === 'crafting' ? null : 'crafting')}
            className="gap-2"
          >
            <Hammer className="h-5 w-5" />
            Crafting
          </Button>
        </div>
      </div>

      {/* Side Panels */}
      {activePanel && (
        <div className="absolute right-4 top-20 bottom-4 w-96 z-20 pointer-events-auto">
          <Tabs value={activePanel} onValueChange={(v) => setActivePanel(v as any)} className="h-full">
            <TabsList className="hidden">
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="crafting">Crafting</TabsTrigger>
            </TabsList>
            <TabsContent value="inventory" className="h-full mt-0">
              <InventoryPanel serverId={serverId} />
            </TabsContent>
            <TabsContent value="crafting" className="h-full mt-0">
              <CraftingPanel serverId={serverId} />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
}
