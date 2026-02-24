import { useState, useEffect } from 'react';

export function useActionPoints() {
  const [currentPoints, setCurrentPoints] = useState(10);
  const maxPoints = 10;

  const spendPoints = (amount: number) => {
    setCurrentPoints((prev) => Math.max(0, prev - amount));
  };

  const restorePoints = () => {
    setCurrentPoints(maxPoints);
  };

  return {
    currentPoints,
    maxPoints,
    spendPoints,
    restorePoints,
  };
}
