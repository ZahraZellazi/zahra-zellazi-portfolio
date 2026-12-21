"use client";

import React from "react";
import * as THREE from "three";

interface ReflectiveFloorProps {
  floorMatRef: React.RefObject<THREE.MeshStandardMaterial | null>;
}

export function ReflectiveFloor({ floorMatRef }: ReflectiveFloorProps) {
  return (
    <group position={[0, -1.25, -62]}>
      {/* Primary architectural horizon slab catching soft shadows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[180, 260]} />
        <meshStandardMaterial
          ref={floorMatRef}
          color="#dce5f2"
          roughness={0.28}
          metalness={0.25}
          envMapIntensity={1.15}
        />
      </mesh>

      {/* Subtle architectural meridian lines inlaid along the observatory spine */}
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.045, 220]} />
        <meshBasicMaterial color="#7db8ff" transparent opacity={0.28} />
      </mesh>
      <mesh position={[-5.2, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.02, 220]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
      </mesh>
      <mesh position={[5.2, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.02, 220]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
      </mesh>

      {/* Transverse horizon markers at key zone boundaries */}
      {[52, 36, 16, -2, -22, -52, -72].map((zOffset, idx) => (
        <mesh key={idx} position={[0, 0.016, zOffset]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 0.02]} />
          <meshBasicMaterial color="#8ebcff" transparent opacity={0.18} />
        </mesh>
      ))}
    </group>
  );
}
