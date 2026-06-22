"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import * as THREE from "three";

// A slowly rotating, distorted wireframe icosahedron that drifts toward the
// pointer. Sits behind the hero copy as an ambient focal point.
function DistortedShape() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.x = t * 0.08;
    mesh.current.rotation.y = t * 0.1;
    // Ease toward the pointer for a subtle parallax feel.
    const { x, y } = state.pointer;
    mesh.current.position.x += (x * 0.6 - mesh.current.position.x) * 0.03;
    mesh.current.position.y += (y * 0.4 - mesh.current.position.y) * 0.03;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={mesh} scale={2.1}>
        <icosahedronGeometry args={[1, 6]} />
        <MeshDistortMaterial
          color="#a855f7"
          emissive="#ec4899"
          emissiveIntensity={0.6}
          roughness={0.15}
          metalness={0.7}
          distort={0.45}
          speed={1.8}
          wireframe
        />
      </mesh>
    </Float>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 3, 5]} intensity={1.4} color="#22d3ee" />
      <pointLight position={[-4, -2, -3]} intensity={2.4} color="#a855f7" />
      <pointLight position={[4, -3, 2]} intensity={1.8} color="#ec4899" />
      <DistortedShape />
      <Stars
        radius={60}
        depth={40}
        count={2500}
        factor={4}
        saturation={0}
        fade
        speed={0.6}
      />
    </Canvas>
  );
}
