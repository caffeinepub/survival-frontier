import { useState, useEffect } from 'react';

export function useSurvivalStats() {
  const [health, setHealth] = useState(100);
  const [hunger, setHunger] = useState(100);

  useEffect(() => {
    const interval = setInterval(() => {
      setHunger((prev) => Math.max(0, prev - 1));
      if (hunger <= 0) {
        setHealth((prev) => Math.max(0, prev - 2));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [hunger]);

  return {
    health,
    hunger,
    setHealth,
    setHunger,
  };
}
