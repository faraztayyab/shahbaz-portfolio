"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type PlatformProps = {
  reducedMotion?: boolean;
};

export function Platform({ reducedMotion = false }: PlatformProps) {
  const glow = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (glow.current) {
      const mat = glow.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.18 + Math.sin(t * 1.1) * 0.04;
    }
    if (core.current) {
      const mat = core.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.22 + Math.cos(t * 0.9) * 0.05;
    }
  });

  return (
    <group position={[0, -1.35, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.55, 64]} />
        <meshStandardMaterial
          color="#0b1224"
          metalness={0.85}
          roughness={0.25}
          emissive="#1e3a8a"
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh ref={core} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[0.18, 0.42, 64]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.22}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh ref={glow} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[0.5, 1.35, 64]} />
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.18}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <ringGeometry args={[1.2, 1.55, 64]} />
        <meshBasicMaterial
          color="#7c3aed"
          transparent
          opacity={0.08}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <pointLight
        position={[0, 0.4, 0]}
        intensity={1.2}
        distance={3.5}
        color="#38bdf8"
      />
    </group>
  );
}
