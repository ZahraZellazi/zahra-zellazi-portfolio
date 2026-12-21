"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function ConnectSanctuary() {
  const pearlRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (pearlRef.current) {
      pearlRef.current.position.y = 1.75 + Math.sin(t * 0.6) * 0.14;
      pearlRef.current.rotation.y += dt * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.06;
    }
  });

  return (
    <group position={[0, 0, -135]}>
      {/* Serene monumental white portal ring mirroring Scene 01 */}
      <mesh position={[0, 2.0, 0]} castShadow receiveShadow>
        <torusGeometry args={[4.5, 0.3, 32, 96]} />
        <meshStandardMaterial
          color="#f5f8fd"
          roughness={0.28}
          metalness={0.1}
          envMapIntensity={1.0}
        />
      </mesh>
      <mesh ref={ringRef} position={[0, 2.0, 0.25]}>
        <torusGeometry args={[3.9, 0.032, 16, 96]} />
        <meshStandardMaterial
          color="#b9cbe6"
          roughness={0.18}
          metalness={0.86}
        />
      </mesh>

      {/* Calm levitating optical glass pearl */}
      <mesh ref={pearlRef} position={[0, 1.75, 0.5]} castShadow>
        <sphereGeometry args={[0.92, 48, 48]} />
        <meshPhysicalMaterial
          color="#e4f0ff"
          roughness={0.05}
          metalness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.04}
          transparent
          opacity={0.78}
          iridescence={0.55}
          iridescenceIOR={1.34}
        />
      </mesh>

      {/* Soft grounded dais */}
      <mesh position={[0, -1.16, 0]} receiveShadow>
        <cylinderGeometry args={[5.2, 5.5, 0.14, 64]} />
        <meshStandardMaterial color="#f0f4fa" roughness={0.34} metalness={0.1} />
      </mesh>
    </group>
  );
}
