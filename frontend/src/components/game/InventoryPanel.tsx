import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Package } from 'lucide-react';
import { useInventory } from '../../hooks/useInventory';

interface InventoryPanelProps {
  serverId: string;
}

export default function InventoryPanel({ serverId }: InventoryPanelProps) {
  const { items } = useInventory();

  return (
    <Card className="h-full flex flex-col bg-card/95 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          Inventory
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="grid grid-cols-4 gap-2">
            {items.map((item, index) => (
              <div
                key={index}
                className="aspect-square border-2 border-border rounded-lg bg-accent/20 hover:bg-accent/40 transition-colors flex items-center justify-center cursor-pointer"
              >
                <img
                  src="/assets/generated/resource-icons.dim_192x192.png"
                  alt={item.name}
                  className="w-12 h-12 object-contain"
                />
              </div>
            ))}
            {Array.from({ length: 20 - items.length }).map((_, index) => (
              <div
                key={`empty-${index}`}
                className="aspect-square border-2 border-dashed border-border/50 rounded-lg bg-background/50"
              />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
