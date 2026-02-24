import { useState } from 'react';

interface InventoryItem {
  id: number;
  name: string;
  type: string;
}

export function useInventory() {
  const [items, setItems] = useState<InventoryItem[]>([
    { id: 1, name: 'Wood', type: 'resource' },
    { id: 2, name: 'Stone', type: 'resource' },
  ]);

  const addItem = (item: InventoryItem) => {
    setItems((prev) => [...prev, item]);
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    items,
    addItem,
    removeItem,
  };
}
