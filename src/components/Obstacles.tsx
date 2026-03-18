import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store';
import * as THREE from 'three';

// Types of obstacles:
// 0: Low block (need to jump)
// 1: High block (need to slide)
// 2: Full block (need to change lane)

interface ObstacleData {
  id: number;
  type: number;
  lane: number;
  z: number;
}

export function Obstacles() {
  const { speed, gameOver, gameStarted, setGameOver, lane: playerLane, isJumping, isSliding } = useGameStore();
  const [obstacles, setObstacles] = useState<ObstacleData[]>([]);
  const nextSpawnZ = useRef(-50);
  const obstacleId = useRef(0);

  useEffect(() => {
    if (!gameStarted || !gameOver) {
      setObstacles([]);
      nextSpawnZ.current = -50;
    }
  }, [gameStarted, gameOver]);

  useFrame((_, delta) => {
    if (gameOver || !gameStarted) return;

    // Spawn new obstacles
    if (nextSpawnZ.current > -200) {
      const type = Math.floor(Math.random() * 3);
      const lane = Math.floor(Math.random() * 3) - 1; // -1, 0, 1
      
      setObstacles((prev) => [
        ...prev,
        { id: obstacleId.current++, type, lane, z: nextSpawnZ.current }
      ]);
      
      // Decrease distance between obstacles as speed increases, but keep a minimum relative to speed
      const spawnDist = Math.max(speed * 0.8, 40 - (speed - 20) * 0.5);
      nextSpawnZ.current -= spawnDist + Math.random() * 10;
    }

    // Move obstacles and check collisions
    setObstacles((prev) => {
      const newObs = prev.map((obs) => {
        const newZ = obs.z + speed * delta;
        
        // Collision detection
        const pX = playerLane * 2.5;
        let pYMin = 0;
        let pYMax = 1;
        if (isJumping) {
          pYMin = 1.5; // Roughly
          pYMax = 4;
        } else if (isSliding) {
          pYMin = 0;
          pYMax = 0.5;
        }

        const oX = obs.lane * 2.5;
        let oYMin = 0;
        let oYMax = 1;
        if (obs.type === 0) {
          oYMin = 0; oYMax = 1; // Low block
        } else if (obs.type === 1) {
          oYMin = 0.7; oYMax = 1.7; // High block (floating)
        } else {
          oYMin = 0; oYMax = 4; // Full block
        }

        // Check overlap
        const zOverlap = newZ > -0.5 && newZ < 0.5;
        const xOverlap = Math.abs(pX - oX) < 1.0;
        const yOverlap = pYMin < oYMax && pYMax > oYMin;

        if (zOverlap && xOverlap && yOverlap) {
          setGameOver(true);
        }

        return { ...obs, z: newZ };
      }).filter((obs) => obs.z < 20); // Remove passed obstacles

      // Update nextSpawnZ
      nextSpawnZ.current += speed * delta;

      return newObs;
    });
  });

  return (
    <group>
      {obstacles.map((obs) => {
        let y = 0.5;
        let height = 1;
        let color = "#ef4444"; // Red

        if (obs.type === 0) {
          y = 0.5;
          height = 1;
          color = "#ef4444"; // Spike/Block
        } else if (obs.type === 1) {
          y = 1.2;
          height = 1;
          color = "#cbd5e1"; // Floating cloud/block
        } else {
          y = 1.5;
          height = 3;
          color = "#8b5cf6"; // Wall
        }

        return (
          <mesh key={obs.id} position={[obs.lane * 2.5, y, obs.z]} castShadow receiveShadow>
            <boxGeometry args={[1.8, height, 1]} />
            <meshStandardMaterial color={color} />
          </mesh>
        );
      })}
    </group>
  );
}
