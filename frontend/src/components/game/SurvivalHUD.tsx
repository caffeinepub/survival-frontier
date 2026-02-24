import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Heart, Drumstick } from 'lucide-react';
import { useSurvivalStats } from '../../hooks/useSurvivalStats';

export default function SurvivalHUD() {
  const { health, hunger } = useSurvivalStats();

  return (
    <Card className="bg-card/90 backdrop-blur-sm border-border/50">
      <CardContent className="p-4 space-y-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Heart className="h-4 w-4 text-red-500" />
            <span>Health</span>
            <span className="ml-auto">{health}/100</span>
          </div>
          <Progress value={health} className="h-2" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Drumstick className="h-4 w-4 text-amber-500" />
            <span>Hunger</span>
            <span className="ml-auto">{hunger}/100</span>
          </div>
          <Progress value={hunger} className="h-2" />
        </div>
      </CardContent>
    </Card>
  );
}
