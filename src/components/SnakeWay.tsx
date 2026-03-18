import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store';
import * as THREE from 'three';

const SEGMENT_LENGTH = 20;
const NUM_SEGMENTS = 15;

export function SnakeWay() {
  const { speed, gameOver, gameStarted, isPaused } = useGameStore();
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (gameOver || !gameStarted || isPaused) return;
    if (groupRef.current) {
      groupRef.current.children.forEach((child) => {
        child.position.z += speed * delta;
        if (child.position.z > SEGMENT_LENGTH) {
          child.position.z -= SEGMENT_LENGTH * NUM_SEGMENTS;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: NUM_SEGMENTS }).map((_, i) => (
        <group key={i} position={[0, -0.5, -i * SEGMENT_LENGTH]}>
          {/* Main path */}
          <mesh receiveShadow>
            <boxGeometry args={[8, 1, SEGMENT_LENGTH]} />
            <meshStandardMaterial color="#eab308" /> {/* Yellow */}
          </mesh>
          {/* Side ridges to look more like a snake */}
          <mesh position={[-4.2, 0.2, 0]} receiveShadow>
            <boxGeometry args={[0.4, 1.4, SEGMENT_LENGTH]} />
            <meshStandardMaterial color="#ca8a04" />
          </mesh>
          <mesh position={[4.2, 0.2, 0]} receiveShadow>
            <boxGeometry args={[0.4, 1.4, SEGMENT_LENGTH]} />
            <meshStandardMaterial color="#ca8a04" />
          </mesh>
          {/* Scale pattern (simple lines) */}
          <mesh position={[0, 0.51, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[8, SEGMENT_LENGTH]} />
            <meshBasicMaterial color="#a16207" wireframe transparent opacity={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
