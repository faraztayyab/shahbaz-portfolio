"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type OrbitalRingProps = {
  radius?: number;
  tube?: number;
  speed?: number;
  color?: string;
  opacity?: number;
  rotation?: [number, number, number];
  reducedMotion?: boolean;
  segments?: number;
};

export function OrbitalRing({
  radius = 1.85,
  tube = 0.012,
  speed = 0.25,
  color = "#22d3ee",
  opacity = 0.85,
  rotation = [Math.PI / 2.4, 0.3, 0.2],
  reducedMotion = false,
  segments = 128,
}: OrbitalRingProps) {
  const group = useRef<THREE.Group>(null);
  const geo = useMemo(
    () => new THREE.TorusGeometry(radius, tube, 10, segments),
    [radius, tube, segments]
  );

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.z += delta * speed;
  });

  return (
    <group ref={group} rotation={rotation}>
      <mesh geometry={geo}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2.8}
          transparent
          opacity={opacity}
          roughness={0.2}
          metalness={0.85}
          toneMapped={false}
        />
      </mesh>
      <mesh geometry={geo} scale={1.015}>
        <meshBasicMaterial
          color={color}
          transparent
          opacity={opacity * 0.22}
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
