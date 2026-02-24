import * as THREE from 'three';

export type BiomeType = 'forest' | 'plains' | 'mountains';

export function getBiomeType(x: number, y: number): BiomeType {
  const distance = Math.sqrt(x * x + y * y);
  const angle = Math.atan2(y, x);

  if (distance < 20) return 'plains';
  if (distance > 40) return 'mountains';
  if (Math.sin(angle * 3) > 0) return 'forest';
  return 'plains';
}

export function getBiomeColor(x: number, y: number, z: number): THREE.Color {
  const biome = getBiomeType(x, y);

  switch (biome) {
    case 'forest':
      // Dark forest green with variation
      return new THREE.Color().setHSL(0.3 + Math.random() * 0.05, 0.6, 0.25 + z * 0.01);
    case 'plains':
      // Grassy plains
      return new THREE.Color().setHSL(0.25, 0.5, 0.4 + z * 0.01);
    case 'mountains':
      // Rocky gray-brown
      return new THREE.Color().setHSL(0.1, 0.2, 0.35 + z * 0.02);
    default:
      return new THREE.Color(0x4a5f3a);
  }
}
