import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { toast } from 'sonner';

interface ResourceNode3DProps {
  position: [number, number, number];
  type: 'tree' | 'rock';
}

export default function ResourceNode3D({ position, type }: ResourceNode3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [depleted, setDepleted] = useState(false);

  useFrame(() => {
    if (meshRef.current && hovered) {
      meshRef.current.scale.setScalar(1.1);
    } else if (meshRef.current) {
      meshRef.current.scale.setScalar(1);
    }
  });

  const handleClick = () => {
    if (depleted) return;
    setDepleted(true);
    toast.success(`Gathered ${type === 'tree' ? 'wood' : 'stone'}!`);
    setTimeout(() => setDepleted(false), 10000); // Respawn after 10 seconds
  };

  if (type === 'tree') {
    return (
      <group position={position}>
        <mesh
          ref={meshRef}
          position={[0, 0, 2]}
          onClick={handleClick}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          castShadow
        >
          <cylinderGeometry args={[0.3, 0.4, 4, 8]} />
          <meshStandardMaterial color={depleted ? '#3a3a3a' : '#4a3520'} />
        </mesh>
        <mesh position={[0, 0, 4.5]} castShadow>
          <coneGeometry args={[2, 3, 8]} />
          <meshStandardMaterial color={depleted ? '#2a2a2a' : '#2d5016'} />
        </mesh>
      </group>
    );
  }

  return (
    <mesh
      ref={meshRef}
      position={[position[0], position[1], position[2] + 1]}
      onClick={handleClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      castShadow
    >
      <dodecahedronGeometry args={[1.5, 0]} />
      <meshStandardMaterial color={depleted ? '#3a3a3a' : '#6b7280'} roughness={0.8} />
    </mesh>
  );
}
