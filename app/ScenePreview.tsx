'use client';

import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Stars } from '@react-three/drei';
import { Suspense } from 'react';

function HeroCharacter({ color = '#d5a77c' }: { color?: string }) {
  return (
    <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.18}>
      <group position={[0, -0.15, 0]}>
        <mesh position={[0, 0.15, 0]} castShadow><capsuleGeometry args={[0.48, 1.05, 8, 24]} /><meshStandardMaterial color="#2c3441" roughness={0.65} /></mesh>
        <mesh position={[0, 1.05, 0]} castShadow><sphereGeometry args={[0.36, 32, 32]} /><meshStandardMaterial color={color} roughness={0.72} /></mesh>
        <mesh position={[0, 1.46, 0]} castShadow><sphereGeometry args={[0.38, 32, 24]} /><meshStandardMaterial color="#26232a" roughness={0.92} /></mesh>
        <mesh position={[-0.42, 0.35, 0]} rotation={[0, 0, 0.15]} castShadow><capsuleGeometry args={[0.13, 0.72, 6, 12]} /><meshStandardMaterial color="#d5a77c" /></mesh>
        <mesh position={[0.42, 0.35, 0]} rotation={[0, 0, -0.15]} castShadow><capsuleGeometry args={[0.13, 0.72, 6, 12]} /><meshStandardMaterial color="#d5a77c" /></mesh>
        <mesh position={[-0.17, -0.78, 0]} castShadow><capsuleGeometry args={[0.17, 0.72, 6, 12]} /><meshStandardMaterial color="#242b37" /></mesh>
        <mesh position={[0.17, -0.78, 0]} castShadow><capsuleGeometry args={[0.17, 0.72, 6, 12]} /><meshStandardMaterial color="#242b37" /></mesh>
        <mesh position={[0, 0.12, 0.49]}><sphereGeometry args={[0.055, 12, 12]} /><meshStandardMaterial color="#d8b15d" emissive="#d8b15d" emissiveIntensity={0.7} /></mesh>
      </group>
    </Float>
  );
}

export default function ScenePreview({ color }: { color?: string }) {
  return (
    <Canvas camera={{ position: [0, 1.4, 4.7], fov: 36 }} shadows dpr={[1, 1.5]}>
      <color attach="background" args={['#111319']} />
      <fog attach="fog" args={['#111319', 7, 13]} />
      <ambientLight intensity={0.8} />
      <spotLight position={[3, 5, 3]} intensity={70} angle={0.45} penumbra={0.8} castShadow color="#f2c987" />
      <pointLight position={[-3, 1, -2]} intensity={12} color="#788dff" />
      <Suspense fallback={null}><Stars radius={18} depth={4} count={500} factor={2} saturation={0} fade speed={0.5} /><HeroCharacter color={color} /></Suspense>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.57, 0]} receiveShadow><circleGeometry args={[5, 64]} /><meshStandardMaterial color="#191c24" roughness={0.9} /></mesh>
      <OrbitControls enablePan={false} minDistance={3.5} maxDistance={6.5} minPolarAngle={0.7} maxPolarAngle={2.2} target={[0, 0, 0]} />
    </Canvas>
  );
}
