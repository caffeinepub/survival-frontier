import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RotateCw } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface TurnManagerProps {
  serverId: string;
}

export default function TurnManager({ serverId }: TurnManagerProps) {
  const [turn, setTurn] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleEndTurn = async () => {
    setIsProcessing(true);
    // Simulate turn processing
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setTurn((prev) => prev + 1);
    setIsProcessing(false);
    toast.success('Turn ended. Action points restored!');
  };

  return (
    <Card className="bg-card/90 backdrop-blur-sm border-border/50 pointer-events-auto">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-medium text-muted-foreground">Turn</div>
            <div className="text-2xl font-bold">{turn}</div>
          </div>
          <Button onClick={handleEndTurn} disabled={isProcessing} size="lg" className="gap-2">
            <RotateCw className={`h-4 w-4 ${isProcessing ? 'animate-spin' : ''}`} />
            End Turn
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
