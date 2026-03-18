import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store';
import * as THREE from 'three';

export function Player() {
  const playerRef = useRef<THREE.Group>(null);
  const { lane, isJumping, isSliding, endJump, endSlide, gameOver, gameStarted, speed } = useGameStore();

  const targetX = lane * 2.5;
  const jumpHeight = 4;
  const jumpDuration = Math.max(0.35, 0.6 - (speed - 20) * 0.006);
  const slideDuration = Math.max(0.35, 0.6 - (speed - 20) * 0.006);

  const jumpTimer = useRef(0);
  const slideTimer = useRef(0);

  useEffect(() => {
    if (!gameStarted || !gameOver) {
      jumpTimer.current = 0;
      slideTimer.current = 0;
      if (playerRef.current) {
        playerRef.current.position.y = 0.5;
        playerRef.current.position.x = 0;
        playerRef.current.scale.y = 1;
      }
    }
  }, [gameStarted, gameOver]);

  useFrame((state, delta) => {
    if (!playerRef.current || gameOver) return;

    // Smooth lane changing
    playerRef.current.position.x = THREE.MathUtils.lerp(playerRef.current.position.x, targetX, 15 * delta);

    // Jumping
    if (isJumping) {
      jumpTimer.current += delta;
      const progress = jumpTimer.current / jumpDuration;
      if (progress >= 1) {
        endJump();
        jumpTimer.current = 0;
        playerRef.current.position.y = 0.5;
      } else {
        // Parabola: y = 4 * h * p * (1 - p)
        playerRef.current.position.y = 0.5 + 4 * jumpHeight * progress * (1 - progress);
      }
    } else if (isSliding) {
      slideTimer.current += delta;
      if (slideTimer.current >= slideDuration) {
        endSlide();
        slideTimer.current = 0;
        playerRef.current.scale.y = 1;
        playerRef.current.position.y = 0.5;
      } else {
        playerRef.current.scale.y = 0.5;
        playerRef.current.position.y = 0.25;
      }
    } else {
      playerRef.current.position.y = 0.5;
      playerRef.current.scale.y = 1;
    }
  });

  return (
    <group ref={playerRef} position={[0, 0.5, 0]}>
      {/* Goku-ish body */}
      <mesh castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#f97316" /> {/* Orange */}
      </mesh>
      {/* Hair */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <coneGeometry args={[0.6, 0.8, 4]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}
