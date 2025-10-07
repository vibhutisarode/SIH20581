import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';

// Simple 3D train model using Three.js primitives
function TrainModel() {
  return (
    <group>
      {/* Train body */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[2.5, 0.6, 0.7]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>
      {/* Windows */}
      {[...Array(4)].map((_, i) => (
        <mesh key={i} position={[-0.9 + i * 0.6, 0.45, 0.41]}>
          <boxGeometry args={[0.4, 0.25, 0.05]} />
          <meshStandardMaterial color="#e0e7ef" />
        </mesh>
      ))}
      {/* Wheels */}
      {[...Array(4)].map((_, i) => (
        <mesh key={i} position={[-1 + i * 0.7, 0, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.18, 32]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}
    </group>
  );
}

const Depot3D = () => (
  <div className="w-full h-[400px] rounded-xl shadow-lg bg-white my-8 animate-fade-in">
    <Canvas camera={{ position: [4, 2, 4], fov: 50 }} shadows>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 10, 7]} intensity={1.2} castShadow />
      <Stage environment={null} intensity={0.6}>
        <TrainModel />
      </Stage>
      <OrbitControls enablePan enableZoom enableRotate />
    </Canvas>
  </div>
);

export default Depot3D;
