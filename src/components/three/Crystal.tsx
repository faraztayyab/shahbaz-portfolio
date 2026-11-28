"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

type CrystalProps = {
  mouse: MutableRefObject<{ x: number; y: number }>;
  reducedMotion?: boolean;
  lowPower?: boolean;
};

/** Build an irregular faceted crystal from a displaced icosahedron. */
function createFacetGeometry() {
  const geo = new THREE.IcosahedronGeometry(1, 1);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    const ridge =
      0.08 * Math.sin(n.x * 7.2 + n.y * 3.1) + 0.05 * Math.cos(n.z * 5.4);
    const stretchY = 1 + Math.abs(n.y) * 0.22;
    v.multiplyScalar(1 + ridge);
    v.y *= stretchY;
    v.x *= 0.92;
    v.z *= 0.96;
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export function Crystal({
  mouse,
  reducedMotion = false,
  lowPower = false,
}: CrystalProps) {
  const pivot = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Group>(null);
  const innerLight = useRef<THREE.PointLight>(null);
  const entrance = useRef(0);

  const facetGeo = useMemo(() => createFacetGeometry(), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(facetGeo, 18), [facetGeo]);
  const octaGeo = useMemo(() => new THREE.OctahedronGeometry(0.42, 0), []);
  const shardGeo = useMemo(() => new THREE.TetrahedronGeometry(0.28, 0), []);
  const transmissionBg = useMemo(() => new THREE.Color("#070b16"), []);

  const samples = lowPower ? 4 : 8;
  const resolution = lowPower ? 256 : 384;

  useFrame((state, delta) => {
    if (!pivot.current || !spin.current) return;
    const t = state.clock.elapsedTime;

    if (entrance.current < 1) {
      entrance.current = Math.min(1, entrance.current + delta * 0.9);
      const e = 1 - Math.pow(1 - entrance.current, 3);
      pivot.current.scale.setScalar(0.55 + e * 0.45);
    }

    if (!reducedMotion) {
      spin.current.rotation.x = 0.28 + Math.sin(t * 0.32) * 0.06;
      spin.current.rotation.y = t * 0.18;
      spin.current.rotation.z = Math.sin(t * 0.22) * 0.08;
      pivot.current.position.y = Math.sin(t * 0.7) * 0.1;

      const targetX = mouse.current.x * 0.28;
      const targetY = mouse.current.y * 0.2;
      pivot.current.position.x = THREE.MathUtils.lerp(
        pivot.current.position.x,
        targetX,
        0.055
      );
      pivot.current.position.z = THREE.MathUtils.lerp(
        pivot.current.position.z,
        -targetY * 0.12,
        0.055
      );
      pivot.current.rotation.y = THREE.MathUtils.lerp(
        pivot.current.rotation.y,
        targetX * 0.35,
        0.05
      );
      pivot.current.rotation.x = THREE.MathUtils.lerp(
        pivot.current.rotation.x,
        -targetY * 0.2,
        0.05
      );
    } else {
      spin.current.rotation.set(0.32, 0.55, 0.08);
      pivot.current.position.set(0, 0, 0);
      pivot.current.rotation.set(0, 0, 0);
    }

    if (shell.current && !reducedMotion) {
      shell.current.rotation.y = Math.sin(t * 0.15) * 0.04;
    }

    if (core.current && !reducedMotion) {
      core.current.rotation.y = t * 0.55;
      core.current.rotation.x = -t * 0.28;
      core.current.rotation.z = Math.sin(t * 0.4) * 0.2;
    }

    if (innerLight.current && !reducedMotion) {
      innerLight.current.intensity = 5 + Math.sin(t * 1.5) * 0.8;
    }
  });

  return (
    <group ref={pivot} scale={0.55}>
      <group ref={spin}>
        <pointLight
          ref={innerLight}
          intensity={5}
          distance={5.5}
          color="#8b5cf6"
        />
        <pointLight
          intensity={3.2}
          distance={4.5}
          color="#22d3ee"
          position={[0.45, 0.35, 0.5]}
        />
        <pointLight
          intensity={2.4}
          distance={4}
          color="#3b82f6"
          position={[-0.5, -0.3, 0.35]}
        />
        <pointLight
          intensity={1.8}
          distance={3.5}
          color="#c084fc"
          position={[0.1, 0.6, -0.4]}
        />

        <mesh ref={shell} geometry={facetGeo}>
          <MeshTransmissionMaterial
            backside
            samples={samples}
            resolution={resolution}
            transmission={1}
            roughness={0.04}
            thickness={1.85}
            ior={1.52}
            chromaticAberration={0.08}
            anisotropy={0.2}
            distortion={0.12}
            distortionScale={0.28}
            temporalDistortion={lowPower ? 0 : 0.08}
            color="#dbeafe"
            attenuationColor="#6d28d9"
            attenuationDistance={0.7}
            background={transmissionBg}
          />
        </mesh>

        <lineSegments geometry={edges} renderOrder={2}>
          <lineBasicMaterial
            color="#67e8f9"
            transparent
            opacity={0.72}
            toneMapped={false}
          />
        </lineSegments>

        <mesh
          geometry={shardGeo}
          position={[0.55, 0.15, 0.35]}
          rotation={[0.6, 0.9, 0.2]}
          scale={1.15}
        >
          <meshPhysicalMaterial
            color="#a5b4fc"
            transmission={0.85}
            thickness={0.6}
            roughness={0.08}
            ior={1.45}
            transparent
            opacity={0.7}
            metalness={0.05}
            emissive="#4f46e5"
            emissiveIntensity={0.35}
          />
        </mesh>

        <mesh
          geometry={shardGeo}
          position={[-0.5, -0.25, 0.3]}
          rotation={[-0.4, 1.2, 0.5]}
          scale={0.9}
        >
          <meshPhysicalMaterial
            color="#c4b5fd"
            transmission={0.8}
            thickness={0.5}
            roughness={0.1}
            ior={1.4}
            transparent
            opacity={0.65}
            emissive="#7c3aed"
            emissiveIntensity={0.4}
          />
        </mesh>

        <group ref={core}>
          <mesh geometry={octaGeo}>
            <meshStandardMaterial
              color="#c7d2fe"
              emissive="#22d3ee"
              emissiveIntensity={3.8}
              metalness={0.35}
              roughness={0.12}
              transparent
              opacity={0.92}
              toneMapped={false}
            />
          </mesh>

          <mesh scale={[0.08, 0.55, 0.08]} rotation={[0.3, 0.4, 0.2]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color="#67e8f9"
              emissive="#38bdf8"
              emissiveIntensity={5.5}
              transparent
              opacity={0.88}
              toneMapped={false}
            />
          </mesh>

          <mesh
            scale={[0.52, 0.07, 0.07]}
            rotation={[0.2, -0.6, 0.55]}
            position={[0, 0.05, 0]}
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color="#e9d5ff"
              emissive="#c084fc"
              emissiveIntensity={5}
              transparent
              opacity={0.82}
              toneMapped={false}
            />
          </mesh>

          <mesh scale={0.16} position={[0.12, -0.08, 0.1]}>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#a78bfa"
              emissive="#8b5cf6"
              emissiveIntensity={4}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
