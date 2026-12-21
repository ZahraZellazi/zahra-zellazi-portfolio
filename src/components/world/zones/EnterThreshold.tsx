"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface EnterThresholdProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

export function EnterThreshold({ scrollProgressRef }: EnterThresholdProps) {
  const coreGroupRef = useRef<THREE.Group>(null);
  const irisRing1Ref = useRef<THREE.Mesh>(null);
  const irisRing2Ref = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);

  const edgeGeo = useMemo(() => {
    const base = new THREE.IcosahedronGeometry(1.18, 1);
    const edges = new THREE.EdgesGeometry(base);
    base.dispose();
    return edges;
  }, []);

  useEffect(() => {
    return () => {
      edgeGeo.dispose();
    };
  }, [edgeGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const p = scrollProgressRef.current;

    // Gentle iris opening as camera passes through Portal 01 (0.04 → 0.16)
    const open = THREE.MathUtils.smoothstep(p, 0.04, 0.16);

    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y += dt * 0.14;
      coreGroupRef.current.rotation.x = Math.sin(t * 0.35) * 0.12;
      coreGroupRef.current.position.y = 1.65 + Math.sin(t * 0.7) * 0.08;
      coreGroupRef.current.scale.setScalar(1 + open * 0.25);
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.22;
      innerCoreRef.current.rotation.z = t * 0.14;
    }

    if (irisRing1Ref.current) {
      irisRing1Ref.current.rotation.z += dt * 0.12;
      irisRing1Ref.current.scale.setScalar(1 + open * 0.48);
    }
    if (irisRing2Ref.current) {
      irisRing2Ref.current.rotation.z -= dt * 0.09;
      irisRing2Ref.current.scale.setScalar(1 + open * 0.62);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Monumental Matte Porcelain Portal Arch */}
      <mesh position={[0, 2.0, 0]} castShadow receiveShadow>
        <torusGeometry args={[4.45, 0.34, 32, 96]} />
        <meshStandardMaterial
          color="#f4f7fc"
          roughness={0.32}
          metalness={0.08}
          envMapIntensity={0.95}
        />
      </mesh>

      {/* Brushed silver inner bevel ring */}
      <mesh position={[0, 2.0, 0.18]}>
        <torusGeometry args={[4.06, 0.045, 16, 96]} />
        <meshStandardMaterial
          color="#c8d5e8"
          roughness={0.18}
          metalness={0.86}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Subtle architectural plinth base anchoring portal to horizon floor */}
      <mesh position={[-4.55, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 3.1, 1.4]} />
        <meshStandardMaterial color="#eef3fa" roughness={0.38} metalness={0.08} />
      </mesh>
      <mesh position={[4.55, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 3.1, 1.4]} />
        <meshStandardMaterial color="#eef3fa" roughness={0.38} metalness={0.08} />
      </mesh>

      {/* Flanking translucent vertical glass fins */}
      <mesh position={[-6.4, 1.85, -1.2]} rotation={[0, 0.32, 0]} castShadow>
        <boxGeometry args={[0.08, 6.2, 2.2]} />
        <meshPhysicalMaterial
          color="#d9e8ff"
          roughness={0.08}
          metalness={0.08}
          transparent
          opacity={0.32}
          clearcoat={1}
          iridescence={0.4}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[6.4, 1.85, -1.2]} rotation={[0, -0.32, 0]} castShadow>
        <boxGeometry args={[0.08, 6.2, 2.2]} />
        <meshPhysicalMaterial
          color="#d9e8ff"
          roughness={0.08}
          metalness={0.08}
          transparent
          opacity={0.32}
          clearcoat={1}
          iridescence={0.4}
          depthWrite={false}
        />
      </mesh>

      {/* Central Sculptural Refractive Core */}
      <group ref={coreGroupRef} position={[0, 1.65, 0.4]}>
        {/* Outer translucent optical glass shell */}
        <mesh castShadow>
          <icosahedronGeometry args={[1.14, 1]} />
          <meshPhysicalMaterial
            color="#d8e9ff"
            roughness={0.06}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.05}
            transparent
            opacity={0.46}
            iridescence={0.65}
            iridescenceIOR={1.36}
            depthWrite={false}
          />
        </mesh>

        {/* Fine midnight-silver edge skeleton */}
        <lineSegments geometry={edgeGeo}>
          <lineBasicMaterial color="#1d4485" transparent opacity={0.48} />
        </lineSegments>

        {/* Suspended midnight-blue & ice inner octahedron */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.56, 0]} />
          <meshStandardMaterial
            color="#102c61"
            emissive="#4a95f7"
            emissiveIntensity={0.45}
            roughness={0.2}
            metalness={0.78}
            envMapIntensity={1.4}
          />
        </mesh>

        {/* Delicate luminous point core */}
        <mesh>
          <sphereGeometry args={[0.16, 20, 20]} />
          <meshBasicMaterial color="#e8f3ff" />
        </mesh>
      </group>

      {/* Dual iris aperture orbital rings */}
      <mesh ref={irisRing1Ref} position={[0, 1.65, 0.4]} rotation={[1.22, 0.35, 0]}>
        <torusGeometry args={[2.05, 0.022, 12, 96]} />
        <meshStandardMaterial
          color="#a8c8f5"
          roughness={0.2}
          metalness={0.85}
          transparent
          opacity={0.82}
        />
      </mesh>
      <mesh ref={irisRing2Ref} position={[0, 1.65, 0.4]} rotation={[0.45, 1.12, 0.25]}>
        <torusGeometry args={[2.55, 0.015, 12, 96]} />
        <meshStandardMaterial
          color="#c5bff2"
          roughness={0.22}
          metalness={0.72}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Grounded porcelain step disk */}
      <mesh position={[0, -1.16, 0]} receiveShadow>
        <cylinderGeometry args={[4.2, 4.5, 0.14, 64]} />
        <meshStandardMaterial color="#f0f4fa" roughness={0.36} metalness={0.12} />
      </mesh>
    </group>
  );
}
