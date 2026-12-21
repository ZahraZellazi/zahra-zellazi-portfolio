"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function DiscoverAtrium() {
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (ringARef.current) {
      ringARef.current.rotation.y += dt * 0.18;
      ringARef.current.rotation.x = 0.42 + Math.sin(t * 0.3) * 0.08;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.14;
      ringBRef.current.rotation.y = Math.cos(t * 0.25) * 0.3;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x += dt * 0.1;
      ringCRef.current.rotation.z += dt * 0.08;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.24;
      coreRef.current.position.y = 1.9 + Math.sin(t * 0.85) * 0.1;
    }
  });

  return (
    <group position={[0.4, 0, -14.5]}>
      {/* Three-ringed architectural astrolabe: Data → Intelligence → Systems */}
      <group position={[-1.4, 1.9, 0]}>
        <mesh ref={ringARef} castShadow>
          <torusGeometry args={[2.35, 0.085, 24, 96]} />
          <meshStandardMaterial
            color="#e9f0fa"
            roughness={0.25}
            metalness={0.45}
            envMapIntensity={1.25}
          />
        </mesh>
        <mesh ref={ringBRef} castShadow>
          <torusGeometry args={[1.78, 0.055, 20, 84]} />
          <meshStandardMaterial
            color="#8bc0ff"
            emissive="#2563c9"
            emissiveIntensity={0.25}
            roughness={0.18}
            metalness={0.78}
          />
        </mesh>
        <mesh ref={ringCRef}>
          <torusGeometry args={[1.25, 0.032, 16, 72]} />
          <meshStandardMaterial
            color="#c3bcf2"
            roughness={0.22}
            metalness={0.7}
          />
        </mesh>
      </group>

      {/* Levitating faceted crystal core */}
      <mesh ref={coreRef} position={[-1.4, 1.9, 0]} castShadow>
        <dodecahedronGeometry args={[0.72, 0]} />
        <meshPhysicalMaterial
          color="#a8d1ff"
          emissive="#1e4b96"
          emissiveIntensity={0.35}
          roughness={0.08}
          metalness={0.18}
          clearcoat={1}
          transparent
          opacity={0.78}
          iridescence={0.55}
        />
      </mesh>

      {/* Sculptural frosted vertical glass blades framing the atrium */}
      {[-4.4, -5.8].map((x, idx) => (
        <mesh
          key={`l-${idx}`}
          position={[x, 1.7 + idx * 0.35, -1.6 + idx * 1.4]}
          rotation={[0, 0.38 - idx * 0.12, 0]}
          castShadow
        >
          <boxGeometry args={[0.14, 5.2 - idx * 0.6, 1.75]} />
          <meshPhysicalMaterial
            color="#d2e4fb"
            roughness={0.14}
            metalness={0.1}
            transparent
            opacity={0.26}
            clearcoat={0.9}
            depthWrite={false}
          />
        </mesh>
      ))}
      {[2.6, 4.1].map((x, idx) => (
        <mesh
          key={`r-${idx}`}
          position={[x, 1.5 + idx * 0.25, -2.1 + idx * 1.5]}
          rotation={[0, -0.34 + idx * 0.12, 0]}
          castShadow
        >
          <boxGeometry args={[0.14, 4.8 - idx * 0.5, 1.65]} />
          <meshPhysicalMaterial
            color="#eef3fc"
            roughness={0.28}
            metalness={0.18}
            transparent
            opacity={0.3}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Subtle circular dais beneath astrolabe */}
      <mesh position={[-1.4, -1.16, 0]} receiveShadow>
        <cylinderGeometry args={[2.5, 2.75, 0.16, 64]} />
        <meshStandardMaterial color="#182e57" roughness={0.3} metalness={0.55} />
      </mesh>
    </group>
  );
}
