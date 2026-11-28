"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Crystal } from "./Crystal";
import { OrbitalRing } from "./OrbitalRing";

function SceneContent({
  reducedMotion,
  lowPower,
}: {
  reducedMotion: boolean;
  lowPower: boolean;
}) {
  const mouse = useRef({ x: 0, y: 0 });
  const lightA = useRef<THREE.PointLight>(null);
  const lightB = useRef<THREE.PointLight>(null);
  const lightC = useRef<THREE.PointLight>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse.current.x = x;
      mouse.current.y = y;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (lightA.current) {
      lightA.current.intensity = 2.6 + Math.sin(t * 1.15) * 0.45;
      lightA.current.position.x = 3 + Math.sin(t * 0.4) * 0.25;
    }
    if (lightB.current) {
      lightB.current.intensity = 2 + Math.cos(t * 0.95) * 0.35;
      lightB.current.position.y = -0.8 + Math.sin(t * 0.55) * 0.2;
    }
    if (lightC.current) {
      lightC.current.intensity = 1.5 + Math.sin(t * 0.7 + 1) * 0.25;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight
        ref={lightA}
        position={[3.2, 2.6, 3.2]}
        intensity={2.6}
        color="#60a5fa"
      />
      <pointLight
        ref={lightB}
        position={[-2.8, -0.8, 2.2]}
        intensity={2}
        color="#a78bfa"
      />
      <pointLight
        ref={lightC}
        position={[0.2, 3.2, -1.6]}
        intensity={1.5}
        color="#22d3ee"
      />
      <directionalLight position={[4, 7, 5]} intensity={1.15} color="#e0e7ff" />
      <spotLight
        position={[-3, 4, 2]}
        angle={0.45}
        penumbra={0.6}
        intensity={1.1}
        color="#c4b5fd"
      />

      <group scale={0.98} position={[0, 0.02, 0]}>
        <Crystal
          mouse={mouse}
          reducedMotion={reducedMotion}
          lowPower={lowPower}
        />

        <OrbitalRing
          radius={1.38}
          tube={0.013}
          color="#22d3ee"
          speed={0.22}
          opacity={0.92}
          rotation={[Math.PI / 2.15, 0.28, 0.12]}
          reducedMotion={reducedMotion}
          segments={lowPower ? 96 : 160}
        />
        <OrbitalRing
          radius={1.6}
          tube={0.01}
          color="#a855f7"
          speed={-0.15}
          opacity={0.72}
          rotation={[Math.PI / 3.1, -0.45, 0.55]}
          reducedMotion={reducedMotion}
          segments={lowPower ? 96 : 140}
        />
        <OrbitalRing
          radius={1.8}
          tube={0.008}
          color="#3b82f6"
          speed={0.11}
          opacity={0.48}
          rotation={[1.05, 0.85, -0.3]}
          reducedMotion={reducedMotion}
          segments={lowPower ? 80 : 128}
        />
        <OrbitalRing
          radius={1.98}
          tube={0.006}
          color="#67e8f9"
          speed={-0.08}
          opacity={0.28}
          rotation={[0.55, -0.9, 0.7]}
          reducedMotion={reducedMotion}
          segments={lowPower ? 64 : 100}
        />

        {!lowPower && (
          <Sparkles
            count={24}
            scale={[3.6, 3.6, 3.6]}
            size={2}
            speed={reducedMotion ? 0 : 0.35}
            opacity={0.4}
            color="#a5b4fc"
          />
        )}
      </group>

      <Environment preset="city" environmentIntensity={0.62} />
    </>
  );
}

function StaticFallback() {
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center">
      <div className="relative size-[min(78vw,26rem)]">
        <div className="absolute inset-[10%] rounded-full bg-violet/25 blur-3xl" />
        <div className="absolute inset-[18%] rounded-full bg-electric/20 blur-2xl" />
        <div className="absolute inset-[22%] rotate-[18deg] rounded-[2rem] border border-cyan/35 bg-gradient-to-br from-electric/30 via-violet/25 to-purple/35 shadow-[0_0_90px_rgb(59_130_246_/0.4)] backdrop-blur-sm" />
        <div className="absolute inset-[32%] -rotate-[12deg] rounded-[1.5rem] border border-violet/45 bg-navy-surface/55 shadow-[0_0_70px_rgb(168_85_247_/0.4)]" />
        <div className="absolute inset-[40%] rotate-[8deg] rounded-xl border border-cyan/25 bg-gradient-to-tr from-cyan/20 to-transparent" />
        <div className="absolute inset-x-[16%] bottom-[10%] h-10 rounded-full bg-electric/30 blur-2xl" />
        <div className="absolute inset-x-[28%] bottom-[14%] h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent" />
      </div>
    </div>
  );
}

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [webglOk, setWebglOk] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const ok = !!(
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
      );
      setWebglOk(ok);
    } catch {
      setWebglOk(false);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 768px)").matches;
    const cores = navigator.hardwareConcurrency || 8;
    const saveData =
      "connection" in navigator &&
      Boolean(
        (navigator as Navigator & { connection?: { saveData?: boolean } })
          .connection?.saveData
      );
    setLowPower(narrow || saveData || cores <= 2);
    setDpr(Math.min(window.devicePixelRatio || 1, narrow ? 1.25 : 1.5));
  }, []);

  if (!webglOk) {
    return (
      <div ref={containerRef} className="relative h-full w-full">
        <StaticFallback />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.06, 5.45], fov: 33 }}
        gl={{
          antialias: !lowPower,
          alpha: true,
          powerPreference: "high-performance",
        }}
        frameloop={visible ? "always" : "never"}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.2;
        }}
      >
        <Suspense fallback={null}>
          <SceneContent reducedMotion={reducedMotion} lowPower={lowPower} />
        </Suspense>
      </Canvas>
    </div>
  );
}
