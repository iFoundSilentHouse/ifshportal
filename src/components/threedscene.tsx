'use client'
import { useRef } from 'react';
import { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';


function RotatingCube() {
  const meshRef = useRef<Mesh>(null);

  // Загружаем текстуру из .ico файла
  //const texture = useLoader(THREE.TextureLoader, '/images/favicon.png');

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.8;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} /> {/* Увеличил размер, чтобы текстура была видна лучше */}
      
      {/* Применяем одну и ту же текстуру на все 6 граней */}
      <meshStandardMaterial
        color="#808080"          // базовый серый цвет куба 
        metalness={0.1}
        roughness={0.9}
      />
    </mesh>
  );
}

export default function ThreeDScene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <pointLight position={[-10, -10, -5]} intensity={1} />

      <RotatingCube />
    </>
  );
}