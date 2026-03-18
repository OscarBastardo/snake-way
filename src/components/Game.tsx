import { Canvas } from '@react-three/fiber';
import { Player } from './Player';
import { SnakeWay } from './SnakeWay';
import { Obstacles } from './Obstacles';
import { Controls } from './Controls';
import { UI } from './UI';

export function Game() {
  return (
    <div className="w-full h-screen bg-orange-200 overflow-hidden touch-none relative">
      <Canvas shadows camera={{ position: [0, 6, 12], fov: 50 }}>
        <color attach="background" args={['#fcd34d']} />
        <fog attach="fog" args={['#fcd34d', 30, 100]} />
        
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[20, 50, 20]}
          intensity={1.2}
          castShadow
          shadow-camera-left={-40}
          shadow-camera-right={40}
          shadow-camera-top={40}
          shadow-camera-bottom={-120}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />

        <Player />
        <SnakeWay />
        <Obstacles />
        
        {/* Some floating clouds in the background */}
        <group position={[0, -20, -120]}>
          {Array.from({ length: 40 }).map((_, i) => {
            const side = Math.random() > 0.5 ? 1 : -1;
            const x = side * (Math.random() * 80 + 20); // Keep away from center
            const y = Math.random() * 60 - 10;
            const z = (Math.random() - 0.5) * 200;
            return (
              <mesh key={i} position={[x, y, z]}>
                <sphereGeometry args={[Math.random() * 8 + 3, 16, 16]} />
                <meshStandardMaterial color="#ffffff" transparent opacity={0.6} />
              </mesh>
            );
          })}
        </group>
      </Canvas>
      <Controls />
      <UI />
    </div>
  );
}
