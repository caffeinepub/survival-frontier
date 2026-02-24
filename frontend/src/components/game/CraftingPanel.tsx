import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Hammer } from 'lucide-react';
import { useCraftItem } from '../../hooks/useQueries';
import { toast } from 'sonner';

interface CraftingPanelProps {
  serverId: string;
}

const recipes = [
  { id: 1, name: 'Wooden Axe', ingredients: [1n, 1n], itemType: 10n },
  { id: 2, name: 'Stone Pickaxe', ingredients: [2n, 1n], itemType: 11n },
  { id: 3, name: 'Campfire', ingredients: [1n, 2n], itemType: 12n },
];

export default function CraftingPanel({ serverId }: CraftingPanelProps) {
  const craftItem = useCraftItem();

  const handleCraft = async (recipe: (typeof recipes)[0]) => {
    try {
      await craftItem.mutateAsync({
        recipeIngredients: recipe.ingredients,
        gameServerId: serverId,
        itemType: recipe.itemType,
      });
      toast.success(`Crafted ${recipe.name}!`);
    } catch (error) {
      toast.error('Failed to craft item. Check if you have the required materials.');
    }
  };

  return (
    <Card className="h-full flex flex-col bg-card/95 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Hammer className="h-5 w-5" />
          Crafting
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="space-y-4">
            {recipes.map((recipe) => (
              <div key={recipe.id}>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="/assets/generated/crafting-icons.dim_256x256.png"
                      alt={recipe.name}
                      className="w-16 h-16 object-contain rounded border-2 border-border"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold">{recipe.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        Requires: {recipe.ingredients.length} materials
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleCraft(recipe)}
                    disabled={craftItem.isPending}
                    className="w-full"
                    size="sm"
                  >
                    Craft
                  </Button>
                </div>
                <Separator className="mt-4" />
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
