"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

const COLOR_STOPS = [
  { t: 0.0, bg: new THREE.Color("#0b1f4b"), accent: new THREE.Color("#38bdf8") },
  { t: 0.25, bg: new THREE.Color("#10275e"), accent: new THREE.Color("#7c3aed") },
  { t: 0.5, bg: new THREE.Color("#1b1a52"), accent: new THREE.Color("#f97316") },
  { t: 0.78, bg: new THREE.Color("#0e2859"), accent: new THREE.Color("#84cc16") },
  { t: 1.0, bg: new THREE.Color("#0b1f4b"), accent: new THREE.Color("#a78bfa") },
];

function ArchitecturalDepthScene({ scrollProgressRef, reducedMotion }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const fogRef = useRef<THREE.FogExp2>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const currentBg = useMemo(() => new THREE.Color("#0b1f4b"), []);
  const targetBg = useMemo(() => new THREE.Color("#0b1f4b"), []);
  const targetAccent = useMemo(() => new THREE.Color("#38bdf8"), []);

  const ringZs = useMemo(() => Array.from({ length: 14 }, (_, i) => 6 - i * 8), []);

  useFrame(({ scene, camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    // Smooth camera dolly along Z axis driven continuously by page scroll
    const targetZ = 14 - p * 82;
    const smooth = reducedMotion ? 1 : 1 - Math.exp(-dt * 4.5);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, smooth);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      Math.sin(p * Math.PI * 2) * 1.1,
      smooth
    );
    camera.lookAt(0, 0, camera.position.z - 16);

    // Sample color progression across sections
    let idx = 0;
    while (idx < COLOR_STOPS.length - 2 && p > COLOR_STOPS[idx + 1].t) idx++;
    const a = COLOR_STOPS[idx];
    const b = COLOR_STOPS[idx + 1];
    const localT = THREE.MathUtils.smoothstep(p, a.t, b.t);
    targetBg.copy(a.bg).lerp(b.bg, localT);
    targetAccent.copy(a.accent).lerp(b.accent, localT);

    currentBg.lerp(targetBg, smooth);
    scene.background = currentBg;
    if (fogRef.current) fogRef.current.color.copy(currentBg);
    if (lightRef.current) {
      lightRef.current.color.copy(targetAccent);
      lightRef.current.position.set(4, 5, camera.position.z - 10);
    }

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.z = p * 0.35;
    }
  });

  return (
    <>
      <fogExp2 ref={fogRef} attach="fog" args={["#0b1f4b", 0.028]} />
      <ambientLight intensity={0.48} color="#dbeafe" />
      <pointLight ref={lightRef} intensity={40} distance={48} color="#38bdf8" />
      <group ref={groupRef}>
        {ringZs.map((z, idx) => (
          <mesh key={z} position={[0, 0, z]} rotation={[0, 0, idx * 0.25]}>
            <torusGeometry args={[10.5, 0.06, 8, 64]} />
            <meshBasicMaterial
              color={idx % 3 === 0 ? "#38bdf8" : idx % 3 === 1 ? "#a78bfa" : "#fb923c"}
              transparent
              opacity={0.2}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function ScrollBackdrop3D({
  scrollProgressRef,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const [visible, setVisible] = useState(true);
  const [ok, setOk] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") || c.getContext("webgl"))) setOk(false);
    } catch {
      setOk(false);
    }
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (!ok) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-gradient-to-br from-[#0b1f4b] via-[#1b1a52] to-[#0e2859]"
      />
    );
  }

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 h-screen w-screen">
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 1.4]}
          camera={{ position: [0, 0, 14], fov: 50 }}
          frameloop={visible ? "always" : "never"}
          gl={{ antialias: true, powerPreference: "low-power" }}
          style={{ width: "100%", height: "100%" }}
        >
          <ArchitecturalDepthScene
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
