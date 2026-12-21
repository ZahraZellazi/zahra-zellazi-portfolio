"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import {
  createAnalyticsMonitorTexture,
  createCodeMonitorTexture,
  createLaptopScreenTexture,
  createWallBoardTexture,
} from "@/components/world/screenTextures";

export type AtelierChapterId =
  | "entrance"
  | "about"
  | "journey"
  | "projects"
  | "stack"
  | "education"
  | "contact";

export interface AtelierChapterSpec {
  id: AtelierChapterId;
  index: string;
  label: string;
  range: [number, number];
  anchor: number;
}

export const ATELIER_CHAPTERS: AtelierChapterSpec[] = [
  { id: "entrance", index: "01", label: "Entrance", range: [0.0, 0.14], anchor: 0.0 },
  { id: "about", index: "02", label: "About", range: [0.14, 0.27], anchor: 0.2 },
  { id: "journey", index: "03", label: "Journey", range: [0.27, 0.43], anchor: 0.35 },
  { id: "projects", index: "04", label: "Projects", range: [0.43, 0.62], anchor: 0.525 },
  { id: "stack", index: "05", label: "Stack", range: [0.62, 0.77], anchor: 0.695 },
  { id: "education", index: "06", label: "Education", range: [0.77, 0.89], anchor: 0.83 },
  { id: "contact", index: "07", label: "Contact", range: [0.89, 1.0], anchor: 0.99 },
];

export function getAtelierChapter(p: number): AtelierChapterSpec {
  const t = THREE.MathUtils.clamp(p, 0, 1);
  for (const ch of ATELIER_CHAPTERS) {
    if (t >= ch.range[0] && t < ch.range[1]) return ch;
  }
  return ATELIER_CHAPTERS[ATELIER_CHAPTERS.length - 1];
}

// One cohesive camera orbit exploring the entire Digital Atelier workstation studio
const STUDIO_CAM_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(4.6, 2.75, 6.2),   // 01 Entrance: heroic wide establishing shot
    new THREE.Vector3(3.4, 2.1, 3.6),    // 02 About: cozy warm desk lamp side
    new THREE.Vector3(0.4, 1.95, 2.95),  // 03 Journey: focused across dual studio monitors
    new THREE.Vector3(-1.85, 1.75, 2.6), // 04 Projects: centered on code monitor & laptop
    new THREE.Vector3(0.2, 4.9, 4.6),    // 05 Stack: elevated architectural drafting view
    new THREE.Vector3(-4.1, 2.45, 2.9),  // 06 Education: framing reference bookshelf & wall board
    new THREE.Vector3(0.6, 2.9, 7.1),    // 07 Contact: serene wide night-studio pull-back
  ],
  false,
  "catmullrom",
  0.5
);

const STUDIO_LOOK_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0.0, 1.45, -0.3),  // Whole workstation
    new THREE.Vector3(1.15, 1.2, 0.0),   // Lamp, notebook & mug
    new THREE.Vector3(0.1, 1.55, -0.7),  // Dual displays
    new THREE.Vector3(-1.2, 1.32, -0.4), // Code monitor + neural laptop
    new THREE.Vector3(0.0, 1.0, -0.4),   // Entire studio top layout
    new THREE.Vector3(-1.8, 1.65, -0.9), // Bookshelf + wall display
    new THREE.Vector3(0.0, 1.55, -0.5),  // Full quiet studio
  ],
  false,
  "catmullrom",
  0.5
);

function DigitalAtelierStudio({
  scrollProgressRef,
  pointerRef,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const lampGlowRef = useRef<THREE.PointLight>(null);
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLook = useMemo(() => new THREE.Vector3(), []);
  const currentLook = useRef(new THREE.Vector3(0, 1.45, -0.3));

  const textures = useMemo(() => {
    return {
      code: createCodeMonitorTexture(),
      analytics: createAnalyticsMonitorTexture(),
      laptop: createLaptopScreenTexture(),
      wall: createWallBoardTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.code.dispose();
      textures.analytics.dispose();
      textures.laptop.dispose();
      textures.wall.dispose();
    };
  }, [textures]);

  useFrame(({ camera, clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const smooth = reducedMotion ? 1 : 1 - Math.exp(-dt * 4.2);

    STUDIO_CAM_PATH.getPointAt(p, desiredPos);
    STUDIO_LOOK_PATH.getPointAt(p, desiredLook);

    if (!reducedMotion) {
      desiredPos.x += pointerRef.current.x * 0.28;
      desiredPos.y += -pointerRef.current.y * 0.16;
    }

    camera.position.lerp(desiredPos, smooth);
    currentLook.current.lerp(desiredLook, smooth);
    camera.lookAt(currentLook.current);

    if (lampGlowRef.current && !reducedMotion) {
      lampGlowRef.current.intensity = 10 + Math.sin(clock.getElapsedTime() * 1.3) * 0.8;
    }
  });

  return (
    <>
      <color attach="background" args={["#060d1f"]} />
      <fog attach="fog" args={["#060d1f", 9, 24]} />

      <ambientLight intensity={0.45} color="#cbd5e1" />
      <hemisphereLight args={["#60a5fa", "#1e1b4b", 0.55]} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={1.1}
        color="#dbeafe"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* Warm desk lamp pool contrasting with cool cyan/violet screens */}
      <pointLight
        ref={lampGlowRef}
        position={[1.95, 1.95, 0.15]}
        intensity={10}
        distance={6}
        color="#fdba74"
      />
      {/* Cool screen spill */}
      <pointLight position={[-0.2, 1.65, 0.2]} intensity={8} distance={7} color="#38bdf8" />
      <pointLight position={[-1.4, 2.2, -1.6]} intensity={7} distance={8} color="#a78bfa" />

      <Environment resolution={128} frames={1} environmentIntensity={0.65}>
        <Lightformer form="rect" intensity={1.8} position={[-6, 4, 2]} rotation={[0, Math.PI / 2, 0]} scale={[12, 4, 1]} color="#38bdf8" />
        <Lightformer form="rect" intensity={1.6} position={[6, 4, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[12, 4, 1]} color="#a78bfa" />
        <Lightformer form="rect" intensity={1.2} position={[0, 7, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[14, 6, 1]} color="#ffedd5" />
      </Environment>

      {/* STUDIO FLOOR & ACOUSTIC BACK WALL */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#0b1428" roughness={0.62} metalness={0.18} />
      </mesh>
      <mesh position={[0, 3.2, -2.15]} receiveShadow>
        <boxGeometry args={[14, 6.8, 0.2]} />
        <meshStandardMaterial color="#0d1730" roughness={0.78} metalness={0.1} />
      </mesh>
      {/* Subtle acoustic vertical wall slats on right side */}
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh key={i} position={[2.2 + i * 0.28, 3.2, -2.02]}>
          <boxGeometry args={[0.1, 6.4, 0.08]} />
          <meshStandardMaterial color="#182442" roughness={0.68} metalness={0.12} />
        </mesh>
      ))}

      {/* WALL ARCHITECTURAL DISPLAY BOARD */}
      <group position={[-0.2, 3.15, -2.0]}>
        <mesh>
          <boxGeometry args={[5.4, 2.05, 0.08]} />
          <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[5.15, 1.85]} />
          <meshBasicMaterial map={textures.wall} />
        </mesh>
      </group>

      {/* WORKSTATION DRAFTING DESK (Dark Walnut Tabletop + Matte Black Steel Legs) */}
      <group position={[0, 0, -0.25]}>
        {/* Tabletop */}
        <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.2, 0.12, 2.05]} />
          <meshStandardMaterial color="#2b1e1a" roughness={0.55} metalness={0.08} />
        </mesh>
        {/* Steel frame legs */}
        {[
          [-2.35, 0.42, -0.78],
          [2.35, 0.42, -0.78],
          [-2.35, 0.42, 0.78],
          [2.35, 0.42, 0.78],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <boxGeometry args={[0.12, 0.84, 0.12]} />
            <meshStandardMaterial color="#1e293b" metalness={0.72} roughness={0.32} />
          </mesh>
        ))}

        {/* Stitched matte desk mat */}
        <mesh position={[-0.1, 0.946, 0.25]} receiveShadow>
          <boxGeometry args={[2.5, 0.015, 0.92]} />
          <meshStandardMaterial color="#111827" roughness={0.92} />
        </mesh>
        {/* Subtle cyan accent strip along rear desk edge */}
        <mesh position={[0, 0.95, -1.0]}>
          <boxGeometry args={[4.9, 0.025, 0.03]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>

        {/* DUAL STUDIO MONITORS WITH REAL PROCEDURAL SCREEN TEXTURES */}
        {/* Left Monitor: Python CV Matcher & Lakehouse SQL Code */}
        <group position={[-0.86, 1.68, -0.58]} rotation={[0, 0.18, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.92, 1.12, 0.07]} />
            <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <planeGeometry args={[1.82, 1.02]} />
            <meshBasicMaterial map={textures.code} />
          </mesh>
          {/* Stand arm */}
          <mesh position={[0, -0.62, -0.06]}>
            <boxGeometry args={[0.12, 0.42, 0.08]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>

        {/* Right Monitor: AI Evaluation Curves & Medallion Pipeline */}
        <group position={[1.05, 1.68, -0.54]} rotation={[0, -0.22, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.85, 1.08, 0.07]} />
            <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <planeGeometry args={[1.75, 0.98]} />
            <meshBasicMaterial map={textures.analytics} />
          </mesh>
          <mesh position={[0, -0.6, -0.06]}>
            <boxGeometry args={[0.12, 0.4, 0.08]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>

        {/* Secondary Angled Laptop: Neural / FAISS Graph */}
        <group position={[-1.9, 0.95, 0.34]} rotation={[0, 0.48, 0]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <boxGeometry args={[0.92, 0.04, 0.64]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.82} roughness={0.26} />
          </mesh>
          <group position={[0, 0.04, -0.3]} rotation={[-0.3, 0, 0]}>
            <mesh position={[0, 0.3, 0]} castShadow>
              <boxGeometry args={[0.92, 0.6, 0.035]} />
              <meshStandardMaterial color="#1e293b" metalness={0.72} roughness={0.28} />
            </mesh>
            <mesh position={[0, 0.3, 0.022]}>
              <planeGeometry args={[0.85, 0.52]} />
              <meshBasicMaterial map={textures.laptop} />
            </mesh>
          </group>
        </group>

        {/* Mechanical Keyboard & Trackpad */}
        <group position={[-0.18, 0.96, 0.28]}>
          <mesh castShadow>
            <boxGeometry args={[0.92, 0.04, 0.32]} />
            <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.025, 0]}>
            <boxGeometry args={[0.84, 0.018, 0.24]} />
            <meshStandardMaterial color="#334155" roughness={0.65} />
          </mesh>
        </group>
        <mesh position={[0.52, 0.96, 0.3]}>
          <boxGeometry args={[0.24, 0.025, 0.2]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Warm Architect Desk Lamp */}
        <group position={[2.05, 0.94, 0.1]}>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.18, 0.2, 0.06, 24]} />
            <meshStandardMaterial color="#1e293b" metalness={0.78} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.52, -0.05]} rotation={[0.1, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.0, 12]} />
            <meshStandardMaterial color="#334155" metalness={0.82} roughness={0.22} />
          </mesh>
          <mesh position={[-0.12, 0.98, 0.05]} rotation={[0, 0, 0.5]}>
            <coneGeometry args={[0.2, 0.28, 24]} />
            <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.3} />
          </mesh>
          <mesh position={[-0.14, 0.9, 0.06]}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshBasicMaterial color="#fde68a" />
          </mesh>
        </group>

        {/* Ceramic Coffee Mug & Engineering Notebook */}
        <mesh position={[1.4, 1.04, 0.45]} castShadow>
          <cylinderGeometry args={[0.09, 0.085, 0.18, 20]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.35} />
        </mesh>
        <mesh position={[1.38, 0.96, 0.06]} rotation={[0, -0.15, 0]} castShadow>
          <boxGeometry args={[0.52, 0.045, 0.7]} />
          <meshStandardMaterial color="#f97316" roughness={0.6} />
        </mesh>

        {/* Minimal Stack of Reference Books on Left Corner */}
        {[
          { y: 0.98, col: "#2563eb", r: 0.05 },
          { y: 1.05, col: "#7c3aed", r: -0.08 },
          { y: 1.12, col: "#0ea5e9", r: 0.02 },
        ].map((b, i) => (
          <mesh key={i} position={[-2.15, b.y, -0.55]} rotation={[0, b.r, 0]} castShadow>
            <boxGeometry args={[0.52, 0.068, 0.72]} />
            <meshStandardMaterial color={b.col} roughness={0.6} />
          </mesh>
        ))}
      </group>
    </>
  );
}

class StudioErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 bg-gradient-to-br from-[#060d1f] via-[#101c42] to-[#1a1545]"
        />
      );
    }
    return this.props.children;
  }
}

export function AtelierWorld3D({
  scrollProgressRef,
  pointerRef,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const [visible, setVisible] = useState(true);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") || c.getContext("webgl"))) setWebgl(false);
    } catch {
      setWebgl(false);
    }
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (!webgl) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-gradient-to-br from-[#060d1f] via-[#101c42] to-[#1a1545]"
      />
    );
  }

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 h-screen w-screen">
      <StudioErrorBoundary>
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [4.6, 2.75, 6.2], fov: 40, near: 0.1, far: 60 }}
          frameloop={visible ? "always" : "never"}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <DigitalAtelierStudio
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </StudioErrorBoundary>
    </div>
  );
}
