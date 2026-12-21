"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DiscoverAtriumProps {
  reducedMotion?: boolean;
}

/**
 * 01 — THE ENGINEER (Central Atrium)
 * Sunlit architectural heart of the museum: raised limestone plinth carrying
 * three precision vertical steles (Systems Thinking, Reliability, Data-to-Intelligence)
 * framed by curved architectural ceiling ribs and tall alabaster light blades.
 */
export function DiscoverAtrium({ reducedMotion = false }: DiscoverAtriumProps) {
  const pulseLineRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion || !pulseLineRef.current) return;
    const mat = pulseLineRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.55 + Math.sin(state.clock.getElapsedTime() * 1.1) * 0.2;
  });

  return (
    <group position={[-2.2, 0, -16]}>
      {/* Raised circular travertine-white architectural dais */}
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.6, 3.85, 0.28, 64]} />
        <meshStandardMaterial color="#edf0f5" roughness={0.5} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.29, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.35, 3.45, 64]} />
        <meshStandardMaterial color="#9fb3ca" metalness={0.8} roughness={0.22} />
      </mesh>

      {/* Three monumental engineering pillars (steles) */}
      {[
        { x: -1.35, h: 4.1, z: -0.5, accent: "#1e4b94" },
        { x: 0.0, h: 5.1, z: -1.0, accent: "#4c8bd9" },
        { x: 1.35, h: 3.6, z: -0.35, accent: "#7870c4" },
      ].map((stele, idx) => (
        <group key={idx} position={[stele.x, stele.h / 2 + 0.28, stele.z]}>
          {/* Solid matte alabaster stele */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.88, stele.h, 0.42]} />
            <meshStandardMaterial color="#f5f7fa" roughness={0.52} metalness={0.08} />
          </mesh>
          {/* Architectural vertical recessed edge inlay */}
          <mesh position={[0, 0, 0.22]}>
            <boxGeometry args={[0.055, stele.h - 0.5, 0.03]} />
            <meshStandardMaterial
              color={stele.accent}
              emissive={stele.accent}
              emissiveIntensity={0.35}
              roughness={0.22}
              metalness={0.55}
            />
          </mesh>
          {/* Framing translucent glass leaf */}
          <mesh position={[0.52, -0.2, 0.14]}>
            <boxGeometry args={[0.06, stele.h * 0.78, 0.75]} />
            <meshPhysicalMaterial
              color="#dce8f8"
              roughness={0.1}
              transparent
              opacity={0.34}
              clearcoat={1}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}

      {/* Subtle horizontal unifying datum bar connecting the three pillars */}
      <mesh ref={pulseLineRef} position={[0, 2.35, -0.38]}>
        <boxGeometry args={[4.4, 0.035, 0.05]} />
        <meshBasicMaterial color="#4e8cd6" transparent opacity={0.65} />
      </mesh>

      {/* Tall architectural daylight blades flanking the atrium */}
      {[-3.2, -1.6, 0, 1.6, 3.2].map((zOff, i) => (
        <mesh
          key={`blade-${i}`}
          position={[-5.6, 3.8, zOff - 1.5]}
          rotation={[0, 0.18, 0]}
          castShadow
        >
          <boxGeometry args={[0.18, 7.6, 0.9]} />
          <meshStandardMaterial color="#e8edf3" roughness={0.68} metalness={0.06} />
        </mesh>
      ))}
    </group>
  );
}
