"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DataParticlesProps {
  count?: number;
  scrollProgressRef: React.MutableRefObject<number>;
}

export function DataParticles({ count = 1800, scrollProgressRef }: DataParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, basePositions } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);

    const cIce = new THREE.Color("#b8d9ff");
    const cSilver = new THREE.Color("#eef4ff");
    const cLavender = new THREE.Color("#c0b8f5");
    const cBlue = new THREE.Color("#5c9ef5");
    const tmp = new THREE.Color();

    // Deterministic pseudo-random generator for stable hydration/renders
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      // Distribute gracefully along the entire z-corridor [20, -148]
      const z = 20 - rand() * 168;
      // Leave center corridor softly clearer around camera line
      const angle = rand() * Math.PI * 2;
      const radius = 2.6 + Math.pow(rand(), 0.72) * 18;
      const x = Math.cos(angle) * radius;
      const y = -0.5 + rand() * 10.5;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;

      const pick = rand();
      if (pick < 0.35) tmp.copy(cSilver);
      else if (pick < 0.7) tmp.copy(cIce);
      else if (pick < 0.88) tmp.copy(cBlue);
      else tmp.copy(cLavender);

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return { geometry: geo, basePositions: base };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    const p = scrollProgressRef.current;

    // Subtle laminar drift across the entire corridor
    const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const bloom = 1 + Math.sin(p * Math.PI * 2) * 0.08;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const phase = i * 0.17;
      arr[i3] = basePositions[i3] * bloom + Math.sin(t * 0.16 + phase) * 0.12;
      arr[i3 + 1] = basePositions[i3 + 1] + Math.cos(t * 0.14 + phase) * 0.16;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        size={0.09}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
