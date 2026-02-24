import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import ResourceNode3D from './ResourceNode3D';
import { getBiomeColor } from './BiomeGenerator';

interface ResourceNode {
  id: number;
  position: [number, number, number];
  type: 'tree' | 'rock';
}

export default function Terrain3D() {
  const terrainSize = 100;
  const segments = 50;

  const terrain = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(terrainSize, terrainSize, segments, segments);
    const vertices = geometry.attributes.position.array;

    // Generate height map with varied terrain
    for (let i = 0; i < vertices.length; i += 3) {
      const x = vertices[i];
      const y = vertices[i + 1];
      const noise = Math.sin(x * 0.1) * Math.cos(y * 0.1) * 2;
      const hills = Math.sin(x * 0.05) * Math.cos(y * 0.05) * 5;
      vertices[i + 2] = noise + hills;
    }

    geometry.computeVertexNormals();
    return geometry;
  }, [terrainSize, segments]);

  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      vertexColors: true,
      flatShading: false,
    });
  }, []);

  // Apply biome colors to terrain
  useMemo(() => {
    const colors: number[] = [];
    const vertices = terrain.attributes.position.array;

    for (let i = 0; i < vertices.length; i += 3) {
      const x = vertices[i];
      const y = vertices[i + 1];
      const z = vertices[i + 2];
      const color = getBiomeColor(x, y, z);
      colors.push(color.r, color.g, color.b);
    }

    terrain.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  }, [terrain]);

  // Resource nodes scattered across terrain
  const resourceNodes = useMemo(() => {
    const nodes: ResourceNode[] = [];
    for (let i = 0; i < 20; i++) {
      nodes.push({
        id: i,
        position: [
          (Math.random() - 0.5) * terrainSize * 0.8,
          (Math.random() - 0.5) * terrainSize * 0.8,
          0,
        ] as [number, number, number],
        type: Math.random() > 0.5 ? 'tree' : 'rock',
      });
    }
    return nodes;
  }, [terrainSize]);

  return (
    <group>
      <mesh geometry={terrain} material={material} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <meshStandardMaterial vertexColors />
      </mesh>
      {resourceNodes.map((node) => (
        <ResourceNode3D key={node.id} position={node.position} type={node.type} />
      ))}
    </group>
  );
}
