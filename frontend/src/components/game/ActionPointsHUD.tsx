import { Card, CardContent } from '@/components/ui/card';
import { Zap } from 'lucide-react';
import { useActionPoints } from '../../hooks/useActionPoints';

export default function ActionPointsHUD() {
  const { currentPoints, maxPoints } = useActionPoints();

  return (
    <Card className="bg-card/90 backdrop-blur-sm border-border/50">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <Zap className="h-5 w-5 text-amber-400" />
          <div>
            <div className="text-sm font-medium">Action Points</div>
            <div className="text-2xl font-bold">
              {currentPoints}/{maxPoints}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
