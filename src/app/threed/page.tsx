'use client'
import { Canvas } from '@react-three/fiber';
import ThreeDScene from '@/components/threedscene';

export default function Threed() {
  return (
      <Canvas
        className="absolute inset-0 w-full h-full" // Ключевые стили!
        camera={{ position: [0, 0, 3], fov: 75 }}
      >
        <ThreeDScene />
      </Canvas>
  );
}