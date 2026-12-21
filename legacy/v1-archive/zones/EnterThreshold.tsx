"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface EnterThresholdProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion?: boolean;
}

/**
 * 00 — THE ENTRANCE
 * Monumental contemporary museum foyer: double-height alabaster portal frame,
 * receding vertical light louvers, overhead skylight oculus, and calm glazed
 * threshold doors that gently part open as the visitor scrolls inside.
 */
export function EnterThreshold({
  scrollProgressRef,
  reducedMotion = false,
}: EnterThresholdProps) {
  const leftDoorRef = useRef<THREE.Mesh>(null);
  const rightDoorRef = useRef<THREE.Mesh>(null);
  const oculusRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const open = THREE.MathUtils.smoothstep(scrollProgressRef.current, 0.02, 0.14);

    if (leftDoorRef.current) {
      const targetX = -1.65 - open * 2.1;
      leftDoorRef.current.position.x = reducedMotion
        ? targetX
        : THREE.MathUtils.lerp(leftDoorRef.current.position.x, targetX, 1 - Math.exp(-dt * 5));
    }
    if (rightDoorRef.current) {
      const targetX = 1.65 + open * 2.1;
      rightDoorRef.current.position.x = reducedMotion
        ? targetX
        : THREE.MathUtils.lerp(rightDoorRef.current.position.x, targetX, 1 - Math.exp(-dt * 5));
    }
    if (oculusRingRef.current && !reducedMotion) {
      oculusRingRef.current.rotation.z = state.clock.getElapsedTime() * 0.04;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Monumental Portal Frame — Left & Right architectural jamb piers */}
      <mesh position={[-5.4, 3.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 7.7, 1.8]} />
        <meshStandardMaterial color="#f2f4f7" roughness={0.62} metalness={0.05} />
      </mesh>
      <mesh position={[5.4, 3.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 7.7, 1.8]} />
        <meshStandardMaterial color="#f2f4f7" roughness={0.62} metalness={0.05} />
      </mesh>

      {/* Deep overhanging monumental lintel */}
      <mesh position={[0, 7.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[13.2, 1.45, 2.2]} />
        <meshStandardMaterial color="#eceff4" roughness={0.58} metalness={0.06} />
      </mesh>

      {/* Anodized silver reveal strip framing the portal opening */}
      <mesh position={[-4.26, 3.25, 0.92]}>
        <boxGeometry args={[0.08, 6.5, 0.08]} />
        <meshStandardMaterial color="#b4c2d4" metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh position={[4.26, 3.25, 0.92]}>
        <boxGeometry args={[0.08, 6.5, 0.08]} />
        <meshStandardMaterial color="#b4c2d4" metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh position={[0, 6.5, 0.92]}>
        <boxGeometry args={[8.6, 0.08, 0.08]} />
        <meshStandardMaterial color="#b4c2d4" metalness={0.86} roughness={0.22} />
      </mesh>

      {/* Parting architectural glazed threshold doors */}
      <mesh ref={leftDoorRef} position={[-1.65, 3.15, 0.1]}>
        <boxGeometry args={[3.2, 6.3, 0.1]} />
        <meshPhysicalMaterial
          color="#dce8f6"
          roughness={0.08}
          metalness={0.12}
          transparent
          opacity={0.34}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={rightDoorRef} position={[1.65, 3.15, 0.1]}>
        <boxGeometry args={[3.2, 6.3, 0.1]} />
        <meshPhysicalMaterial
          color="#dce8f6"
          roughness={0.08}
          metalness={0.12}
          transparent
          opacity={0.34}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>

      {/* Foyer stepped architectural threshold plinth */}
      <mesh position={[0, 0.08, 1.8]} receiveShadow>
        <boxGeometry args={[12.8, 0.16, 4.2]} />
        <meshStandardMaterial color="#e8ecf2" roughness={0.45} metalness={0.08} />
      </mesh>

      {/* Shallow dark-slate reflecting strip flanking the entrance walkway */}
      <mesh position={[-5.6, 0.02, 7.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.8, 9.5]} />
        <meshStandardMaterial color="#253852" roughness={0.12} metalness={0.78} />
      </mesh>
      <mesh position={[5.6, 0.02, 7.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.8, 9.5]} />
        <meshStandardMaterial color="#253852" roughness={0.12} metalness={0.78} />
      </mesh>

      {/* Architectural vertical daylight louvers leading visitors into the foyer */}
      {[4.5, 6.5, 8.5, 10.5].map((z) => (
        <group key={`louvers-${z}`} position={[0, 0, z]}>
          <mesh position={[-7.8, 3.4, 0]} castShadow>
            <boxGeometry args={[0.18, 6.8, 0.85]} />
            <meshStandardMaterial color="#edf0f5" roughness={0.62} metalness={0.08} />
          </mesh>
          <mesh position={[7.8, 3.4, 0]} castShadow>
            <boxGeometry args={[0.18, 6.8, 0.85]} />
            <meshStandardMaterial color="#edf0f5" roughness={0.62} metalness={0.08} />
          </mesh>
        </group>
      ))}

      {/* Overhead skylight oculus ring casting quiet sculptural presence */}
      <group position={[0, 7.85, 6.2]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[3.4, 0.14, 16, 72]} />
          <meshStandardMaterial color="#edf1f6" roughness={0.45} metalness={0.12} />
        </mesh>
        <mesh ref={oculusRingRef}>
          <torusGeometry args={[3.15, 0.04, 12, 72]} />
          <meshBasicMaterial color="#90c2f8" />
        </mesh>
      </group>
    </group>
  );
}
