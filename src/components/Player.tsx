import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore, playerState } from '../store';
import * as THREE from 'three';

export function Player() {
  const playerRef = useRef<THREE.Group>(null);
  const { lane, isJumping, isSliding, endJump, endSlide, gameOver, gameStarted, speed, isPaused } = useGameStore();

  const targetX = lane * 2.5;
  const jumpHeight = 3;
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
    if (!playerRef.current || gameOver || isPaused) return;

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

    playerState.y = playerRef.current.position.y;
    playerState.scaleY = playerRef.current.scale.y;
  });

  return (
    <group ref={playerRef} position={[0, 0.5, 0]}>
      {/* Bean Body */}
      <mesh castShadow>
        <capsuleGeometry args={[0.3, 0.4, 16, 16]} />
        <meshStandardMaterial color="#f97316" /> {/* Orange */}
      </mesh>
      {/* Eyes */}
      <group position={[0, 0.2, 0.26]}>
        <mesh position={[-0.12, 0, 0]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.12, 0, 0]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[-0.12, 0, 0.05]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        <mesh position={[0.12, 0, 0.05]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      </group>
    </group>
  );
}
