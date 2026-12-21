"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

export type ChapterId =
  | "home"
  | "about"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "contact";

export interface ChapterSpec {
  id: ChapterId;
  index: string;
  label: string;
  range: [number, number];
  anchor: number;
}

export const CHAPTER_SPECS: ChapterSpec[] = [
  { id: "home", index: "00", label: "Home", range: [0.0, 0.13], anchor: 0.0 },
  { id: "about", index: "01", label: "About", range: [0.13, 0.27], anchor: 0.2 },
  { id: "experience", index: "02", label: "Experience", range: [0.27, 0.44], anchor: 0.355 },
  { id: "projects", index: "03", label: "Projects", range: [0.44, 0.63], anchor: 0.535 },
  { id: "education", index: "04", label: "Education", range: [0.63, 0.76], anchor: 0.695 },
  { id: "skills", index: "05", label: "Skills", range: [0.76, 0.89], anchor: 0.825 },
  { id: "contact", index: "06", label: "Contact", range: [0.89, 1.0], anchor: 0.99 },
];

export function getChapterAtProgress(p: number): ChapterSpec {
  const t = THREE.MathUtils.clamp(p, 0, 1);
  for (const ch of CHAPTER_SPECS) {
    if (t >= ch.range[0] && t < ch.range[1]) return ch;
  }
  return CHAPTER_SPECS[CHAPTER_SPECS.length - 1];
}

// Continuous camera path winding through all 7 architectural environments
const CAMERA_SPLINE = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 2.5, 19.5),     // 00 Home: monumental cobalt portal
    new THREE.Vector3(0, 2.3, 6.5),      // Passing through entrance threshold
    new THREE.Vector3(-2.6, 2.5, -10),   // 01 About: open discovery atrium
    new THREE.Vector3(1.8, 2.4, -29),    // 02 Experience: alcove colonnade start
    new THREE.Vector3(-1.8, 2.5, -45),   // Experience mid-glide
    new THREE.Vector3(0.5, 2.6, -63),    // 03 Projects: entering gallery wing
    new THREE.Vector3(-0.8, 2.5, -80),   // Projects gallery center
    new THREE.Vector3(1.6, 2.9, -98),    // 04 Education: academic colonnade rise
    new THREE.Vector3(0, 3.3, -118),     // 05 Skills: interconnected research hall
    new THREE.Vector3(0, 2.5, -138),     // Approaching final horizon sanctuary
    new THREE.Vector3(0, 2.35, -148),    // 06 Contact: arrival at destination
  ],
  false,
  "catmullrom",
  0.45
);

const LOOK_SPLINE = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 2.5, 0),
    new THREE.Vector3(0, 2.3, -12),
    new THREE.Vector3(0.4, 2.2, -24),
    new THREE.Vector3(-2.0, 2.0, -40),
    new THREE.Vector3(2.0, 2.0, -56),
    new THREE.Vector3(0, 2.0, -76),
    new THREE.Vector3(0, 2.0, -94),
    new THREE.Vector3(0, 2.2, -112),
    new THREE.Vector3(0, 1.8, -132),
    new THREE.Vector3(0, 2.2, -156),
    new THREE.Vector3(0, 2.2, -162),
  ],
  false,
  "catmullrom",
  0.45
);

// Cohesive vibrant architectural lighting progression
const COLOR_KEYS = [
  { t: 0.0, bg: new THREE.Color("#0b1f4b"), accent: new THREE.Color("#38bdf8") },
  { t: 0.2, bg: new THREE.Color("#102963"), accent: new THREE.Color("#60a5fa") },
  { t: 0.36, bg: new THREE.Color("#1a1c56"), accent: new THREE.Color("#a78bfa") },
  { t: 0.54, bg: new THREE.Color("#172059"), accent: new THREE.Color("#f97316") },
  { t: 0.7, bg: new THREE.Color("#0e2b58"), accent: new THREE.Color("#84cc16") },
  { t: 0.84, bg: new THREE.Color("#141e54"), accent: new THREE.Color("#22d3ee") },
  { t: 1.0, bg: new THREE.Color("#0b1f4b"), accent: new THREE.Color("#a78bfa") },
];

function WorldContent({
  scrollProgressRef,
  pointerRef,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const { scene } = useThree();
  const fogRef = useRef<THREE.FogExp2>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const accentLightRef = useRef<THREE.PointLight>(null);
  const floorMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const leftDoorRef = useRef<THREE.Mesh>(null);
  const rightDoorRef = useRef<THREE.Mesh>(null);
  const pulsePacketRef = useRef<THREE.Mesh>(null);

  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLook = useMemo(() => new THREE.Vector3(), []);
  const currentLook = useRef(new THREE.Vector3(0, 2.5, 0));
  const curBg = useMemo(() => new THREE.Color("#0b1f4b"), []);
  const tgtBg = useMemo(() => new THREE.Color("#0b1f4b"), []);
  const tgtAccent = useMemo(() => new THREE.Color("#38bdf8"), []);

  const bayZs = useMemo(() => Array.from({ length: 22 }, (_, i) => 16 - i * 8.5), []);

  useEffect(() => {
    const light = keyLightRef.current;
    if (!light) return;
    scene.add(light.target);
    return () => {
      scene.remove(light.target);
    };
  }, [scene]);

  useFrame(({ camera, clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const smooth = reducedMotion ? 1 : 1 - Math.exp(-dt * 4.8);

    // Camera glides smoothly forward/backward along spline
    CAMERA_SPLINE.getPointAt(p, desiredPos);
    LOOK_SPLINE.getPointAt(p, desiredLook);

    if (!reducedMotion) {
      desiredPos.x += pointerRef.current.x * 0.55;
      desiredPos.y += -pointerRef.current.y * 0.28;
    }

    camera.position.lerp(desiredPos, smooth);
    currentLook.current.lerp(desiredLook, smooth);
    camera.lookAt(currentLook.current);

    // Atmosphere color progression
    let idx = 0;
    while (idx < COLOR_KEYS.length - 2 && p > COLOR_KEYS[idx + 1].t) idx++;
    const a = COLOR_KEYS[idx];
    const b = COLOR_KEYS[idx + 1];
    const localT = THREE.MathUtils.smoothstep(p, a.t, b.t);
    tgtBg.copy(a.bg).lerp(b.bg, localT);
    tgtAccent.copy(a.accent).lerp(b.accent, localT);

    curBg.lerp(tgtBg, smooth);
    scene.background = curBg;
    if (fogRef.current) fogRef.current.color.copy(curBg);
    if (floorMatRef.current) floorMatRef.current.color.copy(curBg).multiplyScalar(0.75);

    if (keyLightRef.current) {
      keyLightRef.current.position.set(8, 16, camera.position.z + 6);
      keyLightRef.current.target.position.set(0, 0, camera.position.z - 14);
      keyLightRef.current.target.updateMatrixWorld();
    }
    if (accentLightRef.current) {
      accentLightRef.current.color.copy(tgtAccent);
      accentLightRef.current.position.set(0, 4.5, camera.position.z - 12);
    }

    // Entrance threshold glazed doors smoothly part open as user scrolls in
    const doorOpen = THREE.MathUtils.smoothstep(p, 0.01, 0.11);
    if (leftDoorRef.current) leftDoorRef.current.position.x = -1.75 - doorOpen * 2.5;
    if (rightDoorRef.current) rightDoorRef.current.position.x = 1.75 + doorOpen * 2.5;

    // Animated signal pulse moving across the Skills hall rail
    if (pulsePacketRef.current && !reducedMotion) {
      pulsePacketRef.current.position.x = -5.5 + ((t * 0.25) % 1) * 11;
    }
  });

  return (
    <>
      <fogExp2 ref={fogRef} attach="fog" args={["#0b1f4b", 0.021]} />
      <ambientLight intensity={0.62} color="#dbeafe" />
      <hemisphereLight args={["#60a5fa", "#1e1b4b", 0.72]} />
      <directionalLight ref={keyLightRef} intensity={1.7} color="#f0f9ff" />
      <pointLight ref={accentLightRef} intensity={48} distance={46} color="#38bdf8" />

      <Environment resolution={128} frames={1} environmentIntensity={0.85}>
        <Lightformer form="rect" intensity={2.2} position={[-10, 6, 0]} rotation={[0, Math.PI / 2, 0]} scale={[24, 6, 1]} color="#38bdf8" />
        <Lightformer form="rect" intensity={2.0} position={[10, 6, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[24, 6, 1]} color="#a78bfa" />
        <Lightformer form="rect" intensity={1.6} position={[0, 12, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[28, 8, 1]} color="#fff7ed" />
      </Environment>

      {/* Continuous architectural floor & glowing axis rails */}
      <mesh position={[0, -0.02, -74]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 210]} />
        <meshStandardMaterial ref={floorMatRef} color="#09183b" roughness={0.26} metalness={0.58} />
      </mesh>
      <mesh position={[-3.4, 0.01, -74]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 204]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.7} />
      </mesh>
      <mesh position={[3.4, 0.01, -74]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 204]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.7} />
      </mesh>

      {/* Continuous flanking architectural pilasters & overhead light beams */}
      {bayZs.map((z, idx) => (
        <group key={`bay-${z}`} position={[0, 0, z]}>
          <mesh position={[-9.5, 4.4, 0]}>
            <boxGeometry args={[0.7, 9.0, 0.65]} />
            <meshStandardMaterial color="#122757" roughness={0.5} metalness={0.3} />
          </mesh>
          <mesh position={[9.5, 4.4, 0]}>
            <boxGeometry args={[0.7, 9.0, 0.65]} />
            <meshStandardMaterial color="#122757" roughness={0.5} metalness={0.3} />
          </mesh>
          {/* Glowing vertical accent strips alternating palette colors */}
          <mesh position={[-9.12, 4.4, 0.34]}>
            <boxGeometry args={[0.06, 8.2, 0.06]} />
            <meshBasicMaterial color={idx % 3 === 0 ? "#38bdf8" : idx % 3 === 1 ? "#a78bfa" : "#fb923c"} />
          </mesh>
          <mesh position={[9.12, 4.4, 0.34]}>
            <boxGeometry args={[0.06, 8.2, 0.06]} />
            <meshBasicMaterial color={idx % 3 === 0 ? "#a78bfa" : idx % 3 === 1 ? "#a3e635" : "#38bdf8"} />
          </mesh>
          {/* Overhead portal beam */}
          <mesh position={[0, 8.6, 0]}>
            <boxGeometry args={[19.8, 0.55, 0.72]} />
            <meshStandardMaterial color="#10224c" roughness={0.48} metalness={0.32} />
          </mesh>
        </group>
      ))}

      {/* 00 — HOME: Monumental Entrance Threshold */}
      <group position={[0, 0, 0]}>
        <mesh position={[-5.6, 4.0, 0]}>
          <boxGeometry args={[2.2, 8.0, 1.6]} />
          <meshStandardMaterial color="#18326b" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[5.6, 4.0, 0]}>
          <boxGeometry args={[2.2, 8.0, 1.6]} />
          <meshStandardMaterial color="#18326b" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[0, 7.6, 0]}>
          <boxGeometry args={[13.4, 1.3, 2.0]} />
          <meshStandardMaterial color="#18326b" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh ref={leftDoorRef} position={[-1.75, 3.4, 0.1]}>
          <boxGeometry args={[3.4, 6.8, 0.12]} />
          <meshPhysicalMaterial color="#7dd3fc" transparent opacity={0.28} roughness={0.08} clearcoat={1} />
        </mesh>
        <mesh ref={rightDoorRef} position={[1.75, 3.4, 0.1]}>
          <boxGeometry args={[3.4, 6.8, 0.12]} />
          <meshPhysicalMaterial color="#c4b5fd" transparent opacity={0.28} roughness={0.08} clearcoat={1} />
        </mesh>
      </group>

      {/* 01 — ABOUT: Open Atrium with 3 colored engineering pillars */}
      <group position={[4.5, 0, -21]}>
        {[
          { x: -1.4, h: 4.0, col: "#38bdf8" },
          { x: 0.0, h: 5.2, col: "#a78bfa" },
          { x: 1.4, h: 3.6, col: "#fb923c" },
        ].map((st, i) => (
          <group key={i} position={[st.x, st.h / 2, 0]}>
            <mesh>
              <boxGeometry args={[0.9, st.h, 0.6]} />
              <meshStandardMaterial color="#172f66" roughness={0.35} metalness={0.4} />
            </mesh>
            <mesh position={[0, 0, 0.32]}>
              <boxGeometry args={[0.08, st.h - 0.5, 0.05]} />
              <meshBasicMaterial color={st.col} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 02 — EXPERIENCE: 4 Sequential Career Monuments */}
      {[
        { z: -34, x: -5.4, h: 4.8, col: "#38bdf8" }, // LittleBig Connection
        { z: -42, x: 5.4, h: 4.1, col: "#fb923c" },  // Tunisair Handling
        { z: -49, x: -5.4, h: 3.6, col: "#a78bfa" }, // Karriery
        { z: -56, x: 5.4, h: 3.1, col: "#60a5fa" },  // STEG
      ].map((m, i) => (
        <group key={i} position={[m.x, 0, m.z]}>
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[2.8, 1.0, 2.2]} />
            <meshStandardMaterial color="#1a3269" roughness={0.4} metalness={0.35} />
          </mesh>
          <mesh position={[0, 1.0 + m.h / 2, 0]}>
            <boxGeometry args={[1.6, m.h, 0.9]} />
            <meshStandardMaterial color="#13295c" roughness={0.32} metalness={0.45} />
          </mesh>
          <mesh position={[0, 1.0 + m.h, 0]}>
            <boxGeometry args={[1.9, 0.14, 1.1]} />
            <meshBasicMaterial color={m.col} />
          </mesh>
        </group>
      ))}

      {/* 03 — PROJECTS: Exhibition Gallery Alcove Frames */}
      {[-69, -76, -83, -90].map((z, i) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-6.8, 2.4, 0]}>
            <boxGeometry args={[0.3, 4.4, 3.8]} />
            <meshStandardMaterial color="#192a63" roughness={0.4} metalness={0.35} />
          </mesh>
          <mesh position={[6.8, 2.4, 0]}>
            <boxGeometry args={[0.3, 4.4, 3.8]} />
            <meshStandardMaterial color="#192a63" roughness={0.4} metalness={0.35} />
          </mesh>
          <mesh position={[-6.62, 4.4, 0]}>
            <boxGeometry args={[0.08, 0.08, 3.5]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#fb923c" : "#38bdf8"} />
          </mesh>
          <mesh position={[6.62, 4.4, 0]}>
            <boxGeometry args={[0.08, 0.08, 3.5]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#a78bfa" : "#a3e635"} />
          </mesh>
        </group>
      ))}

      {/* 04 — EDUCATION: Academic Colonnade & Honours Dais */}
      <group position={[0, 0, -108]}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[4.4, 4.8, 0.5, 48]} />
          <meshStandardMaterial color="#163063" roughness={0.35} metalness={0.42} />
        </mesh>
        <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[4.0, 4.2, 48]} />
          <meshBasicMaterial color="#a3e635" />
        </mesh>
      </group>

      {/* 05 — SKILLS: Interconnected Research Hall Bus & Tables */}
      <group position={[0, 0, -128]}>
        <mesh position={[0, 1.5, 0]}>
          <boxGeometry args={[12.5, 0.08, 0.2]} />
          <meshBasicMaterial color="#22d3ee" />
        </mesh>
        <mesh ref={pulsePacketRef} position={[0, 1.5, 0]}>
          <boxGeometry args={[0.45, 0.45, 0.45]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        {[-4.8, -2.4, 0, 2.4, 4.8].map((x, idx) => (
          <mesh key={x} position={[x, 0.65, 0]}>
            <boxGeometry args={[1.6, 1.3, 1.6]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#18336b" : "#2e236c"}
              roughness={0.35}
              metalness={0.45}
            />
          </mesh>
        ))}
      </group>

      {/* 06 — CONTACT: Final Horizon Sanctuary Portal */}
      <group position={[0, 0, -158]}>
        <mesh position={[0, 3.8, 0]}>
          <torusGeometry args={[5.2, 0.35, 24, 72]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.28} metalness={0.6} />
        </mesh>
        <mesh position={[0, 3.8, 0.12]}>
          <torusGeometry args={[4.6, 0.07, 12, 72]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        <mesh position={[0, 3.8, -0.4]}>
          <circleGeometry args={[4.45, 64]} />
          <meshBasicMaterial color="#7c3aed" transparent opacity={0.18} />
        </mesh>
      </group>
    </>
  );
}

class WorldErrorBoundary extends Component<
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
          className="fixed inset-0 z-0 bg-gradient-to-br from-[#0b1f4b] via-[#1a1c56] to-[#0e2b58]"
        />
      );
    }
    return this.props.children;
  }
}

export function JourneyWorld3D({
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
        className="fixed inset-0 z-0 bg-gradient-to-br from-[#0b1f4b] via-[#1a1c56] to-[#0e2b58]"
      />
    );
  }

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 h-screen w-screen">
      <WorldErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 2.5, 19.5], fov: 44, near: 0.1, far: 220 }}
          frameloop={visible ? "always" : "never"}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <WorldContent
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </WorldErrorBoundary>
    </div>
  );
}
