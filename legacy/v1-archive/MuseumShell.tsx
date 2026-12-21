"use client";

import React, { useMemo } from "react";

interface MuseumShellProps {
  wallMatRef: React.RefObject<THREE.MeshStandardMaterial | null>;
  floorMatRef: React.RefObject<THREE.MeshStandardMaterial | null>;
}

import * as THREE from "three";

/**
 * Continuous contemporary museum shell spanning z: +24 -> -168.
 * Grounds every single scene inside real architecture: fluted concrete colonnade walls,
 * overhead coffered skylight beams, recessed linear cove lights, and honed terrazzo floor
 * with silver expansion joints — eliminating empty floating void.
 */
export function MuseumShell({ wallMatRef, floorMatRef }: MuseumShellProps) {
  // Architectural bay positions every 9 meters along the entire spine
  const bayZs = useMemo(() => {
    const arr: number[] = [];
    for (let z = 18; z >= -162; z -= 9) {
      arr.push(z);
    }
    return arr;
  }, []);

  // Floor transverse brushed-silver expansion joints
  const jointZs = useMemo(() => {
    const arr: number[] = [];
    for (let z = 20; z >= -164; z -= 6) {
      arr.push(z);
    }
    return arr;
  }, []);

  return (
    <group>
      {/* 1. Continuous Honed Midnight Terrazzo Floor */}
      <mesh position={[0, -0.02, -72]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 200]} />
        <meshStandardMaterial
          ref={floorMatRef}
          color="#071026"
          roughness={0.24}
          metalness={0.56}
          envMapIntensity={1.25}
        />
      </mesh>

      {/* Luminous cyan & violet axial guide rails */}
      <mesh position={[-3.0, 0.008, -72]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.07, 196]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.62} />
      </mesh>
      <mesh position={[3.0, 0.008, -72]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.07, 196]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.58} />
      </mesh>

      {/* Center electric-blue guide strip */}
      <mesh position={[0, 0.009, -72]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.04, 192]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.45} />
      </mesh>

      {/* Transverse expansion joints */}
      {jointZs.map((z) => (
        <mesh key={`j-${z}`} position={[0, 0.004, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[22, 0.035]} />
          <meshStandardMaterial color="#334a78" metalness={0.75} roughness={0.25} />
        </mesh>
      ))}

      {/* 2. Continuous Flanking Architectural Gallery Walls (deep navy stone) */}
      <mesh position={[-10.4, 4.4, -72]} receiveShadow>
        <boxGeometry args={[0.9, 9.2, 196]} />
        <meshStandardMaterial
          ref={wallMatRef}
          color="#0d1a38"
          roughness={0.62}
          metalness={0.22}
        />
      </mesh>
      <mesh position={[10.4, 4.4, -72]} receiveShadow>
        <boxGeometry args={[0.9, 9.2, 196]} />
        <meshStandardMaterial color="#0d1834" roughness={0.62} metalness={0.22} />
      </mesh>

      {/* Low brushed silver skirting along both walls */}
      <mesh position={[-9.88, 0.16, -72]}>
        <boxGeometry args={[0.16, 0.32, 196]} />
        <meshStandardMaterial color="#4c6b9c" metalness={0.78} roughness={0.25} />
      </mesh>
      <mesh position={[9.88, 0.16, -72]}>
        <boxGeometry args={[0.16, 0.32, 196]} />
        <meshStandardMaterial color="#4c6b9c" metalness={0.78} roughness={0.25} />
      </mesh>

      {/* Continuous cyan (left) & violet (right) cove light strips */}
      <mesh position={[-9.75, 7.65, -72]}>
        <boxGeometry args={[0.1, 0.12, 192]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
      <mesh position={[9.75, 7.65, -72]}>
        <boxGeometry args={[0.1, 0.12, 192]} />
        <meshBasicMaterial color="#a78bfa" />
      </mesh>

      {/* 3. Rhythmic Pilasters & Overhead Coffered Beams */}
      {bayZs.map((z, idx) => (
        <group key={`bay-${z}`} position={[0, 0, z]}>
          <mesh position={[-9.55, 4.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.85, 8.6, 0.72]} />
            <meshStandardMaterial color="#122142" roughness={0.5} metalness={0.28} />
          </mesh>
          <mesh position={[9.55, 4.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.85, 8.6, 0.72]} />
            <meshStandardMaterial color="#122142" roughness={0.5} metalness={0.28} />
          </mesh>

          <mesh position={[-9.1, 4.2, 0.38]}>
            <boxGeometry args={[0.05, 8.2, 0.05]} />
            <meshBasicMaterial color={idx % 2 === 0 ? "#38bdf8" : "#60a5fa"} />
          </mesh>
          <mesh position={[9.1, 4.2, 0.38]}>
            <boxGeometry args={[0.05, 8.2, 0.05]} />
            <meshBasicMaterial color={idx % 2 === 0 ? "#a78bfa" : "#818cf8"} />
          </mesh>

          <mesh position={[0, 8.25, 0]} castShadow>
            <boxGeometry args={[20.2, 0.62, 0.84]} />
            <meshStandardMaterial color="#101d3b" roughness={0.48} metalness={0.32} />
          </mesh>

          {idx % 2 === 0 && (
            <mesh position={[0, 7.91, -4.5]}>
              <boxGeometry args={[6.4, 0.05, 0.28]} />
              <meshBasicMaterial color={idx % 4 === 0 ? "#7dd3fc" : "#c4b5fd"} />
            </mesh>
          )}
        </group>
      ))}

      {/* Upper clerestory soffits */}
      <mesh position={[-7.6, 8.55, -72]}>
        <boxGeometry args={[5.4, 0.25, 196]} />
        <meshStandardMaterial color="#0b1630" roughness={0.55} metalness={0.28} />
      </mesh>
      <mesh position={[7.6, 8.55, -72]}>
        <boxGeometry args={[5.4, 0.25, 196]} />
        <meshStandardMaterial color="#0b1630" roughness={0.55} metalness={0.28} />
      </mesh>
    </group>
  );
}
