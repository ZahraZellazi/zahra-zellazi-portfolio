"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/providers/ThemeProvider";

interface SceneProps {
  theme: "dark" | "light";
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

function NeuralSculpture({ theme, pointerRef, scrollProgressRef }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  const smoothPointer = useRef({ x: 0, y: 0 });

  const palette = useMemo(() => {
    if (theme === "light") {
      return {
        core: "#2c6ed1",
        shell: "#3e7ce0",
        edges: "#1c4b9e",
        nodes: "#1d5bbf",
        links: "#4d78c9",
        ringPrimary: "#2b6bd4",
        ringSecondary: "#6054b5",
        ambient: "#dce8ff",
        keyLight: "#3b82f6",
        rimLight: "#7c6bd8",
      };
    }
    return {
      core: "#7ab4ff",
      shell: "#75afff",
      edges: "#b8d6ff",
      nodes: "#c7e0ff",
      links: "#6ca8f5",
      ringPrimary: "#7ab4ff",
      ringSecondary: "#b8b0f0",
      ambient: "#9bbfff",
      keyLight: "#7db5ff",
      rimLight: "#b8b0f0",
    };
  }, [theme]);

  const { nodeGeo, linkGeo, edgeGeo } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const count = 92;
    for (let i = 0; i < count; i++) {
      const y = 1 - (2 * (i + 0.5)) / count;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const a = Math.PI * (3 - Math.sqrt(5)) * i;
      const rad = 1.92 + 0.28 * Math.sin(i * 2.2);
      pts.push(new THREE.Vector3(Math.cos(a) * r * rad, y * rad, Math.sin(a) * r * rad));
    }

    const linePositions: number[] = [];
    pts.forEach((p, i) => {
      const nearest = pts
        .map((q, j) => ({ j, d: p.distanceTo(q) }))
        .filter((item) => item.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 3);
      nearest.forEach(({ j, d }) => {
        if (j > i && d < 1.28) {
          linePositions.push(p.x, p.y, p.z, pts[j].x, pts[j].y, pts[j].z);
        }
      });
    });

    const nGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    const ico = new THREE.IcosahedronGeometry(1.16, 2);
    const eGeo = new THREE.EdgesGeometry(ico);
    ico.dispose();

    return { nodeGeo: nGeo, linkGeo: lGeo, edgeGeo: eGeo };
  }, []);

  useEffect(() => {
    return () => {
      nodeGeo.dispose();
      linkGeo.dispose();
      edgeGeo.dispose();
    };
  }, [nodeGeo, linkGeo, edgeGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const s = scrollProgressRef.current;

    smoothPointer.current.x +=
      (pointerRef.current.x - smoothPointer.current.x) * Math.min(1, dt * 3.5);
    smoothPointer.current.y +=
      (pointerRef.current.y - smoothPointer.current.y) * Math.min(1, dt * 3.5);

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.085 + smoothPointer.current.x * 0.55 + s * 0.7;
      groupRef.current.rotation.x =
        Math.sin(t * 0.18) * 0.08 + smoothPointer.current.y * 0.35 + s * 0.22;
      const scale = 1 - s * 0.18;
      groupRef.current.scale.setScalar(scale);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.14;
      coreRef.current.rotation.x = Math.sin(t * 0.25) * 0.12;
    }

    if (shellRef.current) {
      shellRef.current.rotation.y = -t * 0.05;
      shellRef.current.rotation.z = t * 0.035;
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.08;
    if (ring2Ref.current) ring2Ref.current.rotation.x += dt * 0.055;
    if (ring3Ref.current) ring3Ref.current.rotation.y -= dt * 0.04;
  });

  return (
    <>
      <ambientLight color={palette.ambient} intensity={theme === "light" ? 1.5 : 1.05} />
      <pointLight
        color={palette.keyLight}
        position={[3.4, 3.2, 4.5]}
        intensity={theme === "light" ? 20 : 28}
        distance={18}
      />
      <pointLight
        color={palette.rimLight}
        position={[-4, -2.5, 2]}
        intensity={theme === "light" ? 10 : 16}
        distance={16}
      />

      <group ref={groupRef}>
        {/* Translucent geometric glass core (alpha-safe across dark/light themes) */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.08, 4]} />
          <meshPhysicalMaterial
            color={palette.core}
            metalness={0.18}
            roughness={0.12}
            transparent
            opacity={theme === "light" ? 0.3 : 0.42}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.45}
            iridescenceIOR={1.32}
            depthWrite={false}
          />
        </mesh>

        {/* Subtle inner luminous nucleus */}
        <mesh>
          <icosahedronGeometry args={[0.52, 2]} />
          <meshStandardMaterial
            color={palette.edges}
            emissive={palette.core}
            emissiveIntensity={theme === "light" ? 0.25 : 0.65}
            roughness={0.28}
            metalness={0.35}
            transparent
            opacity={theme === "light" ? 0.38 : 0.48}
          />
        </mesh>

        {/* Geodesic edge highlight */}
        <lineSegments geometry={edgeGeo}>
          <lineBasicMaterial
            color={palette.edges}
            transparent
            opacity={theme === "light" ? 0.32 : 0.28}
          />
        </lineSegments>

        {/* Outer wireframe shell */}
        <mesh ref={shellRef}>
          <icosahedronGeometry args={[1.42, 2]} />
          <meshBasicMaterial
            color={palette.shell}
            wireframe
            transparent
            opacity={theme === "light" ? 0.14 : 0.12}
          />
        </mesh>

        {/* Neural node constellation */}
        <points geometry={nodeGeo}>
          <pointsMaterial
            color={palette.nodes}
            size={0.048}
            transparent
            opacity={theme === "light" ? 0.8 : 0.92}
            sizeAttenuation
          />
        </points>

        {/* Synaptic connections */}
        <lineSegments geometry={linkGeo}>
          <lineBasicMaterial
            color={palette.links}
            transparent
            opacity={theme === "light" ? 0.24 : 0.22}
          />
        </lineSegments>

        {/* Orbital precision rings */}
        <mesh ref={ring1Ref} rotation={[1.05, 0.22, 0.1]}>
          <torusGeometry args={[2.22, 0.007, 8, 160]} />
          <meshBasicMaterial
            color={palette.ringPrimary}
            transparent
            opacity={theme === "light" ? 0.34 : 0.28}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[0.32, 1.05, 0.55]}>
          <torusGeometry args={[2.52, 0.005, 8, 160]} />
          <meshBasicMaterial
            color={palette.ringSecondary}
            transparent
            opacity={theme === "light" ? 0.24 : 0.19}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[1.48, -0.4, 0.2]}>
          <torusGeometry args={[2.78, 0.004, 8, 160]} />
          <meshBasicMaterial
            color={palette.ringPrimary}
            transparent
            opacity={theme === "light" ? 0.15 : 0.11}
          />
        </mesh>
      </group>
    </>
  );
}

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticNeuralFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 360" className="h-[84%] w-[84%] max-w-[340px]">
        <defs>
          <radialGradient id="static-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-ice)" stopOpacity="0.45" />
            <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="180" cy="180" r="142" fill="url(#static-core)" />
        <ellipse
          cx="180"
          cy="180"
          rx="132"
          ry="48"
          transform="rotate(-24 180 180)"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.32"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="148"
          ry="58"
          transform="rotate(32 180 180)"
          fill="none"
          stroke="var(--accent-lavender)"
          strokeOpacity="0.28"
        />
        <polygon
          points="180,96 250,138 250,222 180,264 110,222 110,138"
          fill="var(--accent-glow)"
          stroke="var(--accent-ice)"
          strokeOpacity="0.55"
        />
        <polygon
          points="180,126 226,154 226,206 180,234 134,206 134,154"
          fill="none"
          stroke="var(--accent-lavender)"
          strokeOpacity="0.45"
        />
        {[
          [180, 96],
          [250, 138],
          [250, 222],
          [180, 264],
          [110, 222],
          [110, 138],
          [180, 180],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={idx === 6 ? 5 : 3.2}
            fill="var(--accent-ice)"
          />
        ))}
      </svg>
    </div>
  );
}

interface NeuralCoreProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

export function NeuralCore({ scrollProgressRef }: NeuralCoreProps) {
  const { theme, prefersReducedMotion } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current.x = (e.clientX - rect.left) / rect.width - 0.5;
    pointerRef.current.y = (e.clientY - rect.top) / rect.height - 0.5;
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-full w-full select-none"
    >
      {prefersReducedMotion || !webglReady ? (
        <StaticNeuralFallback />
      ) : (
        <CanvasErrorBoundary fallback={<StaticNeuralFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 7.6], fov: 38 }}
            frameloop={inView ? "always" : "never"}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "low-power",
            }}
            style={{ width: "100%", height: "100%" }}
          >
            <NeuralSculpture
              theme={theme}
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
            />
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}
