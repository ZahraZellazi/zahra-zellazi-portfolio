"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { sampleAtmosphere, type SampledAtmosphere } from "@/components/world/sceneConfig";

interface AtmosphereRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  floorMatRef: React.RefObject<THREE.MeshStandardMaterial | null>;
  wallMatRef: React.RefObject<THREE.MeshStandardMaterial | null>;
}

export function AtmosphereRig({
  scrollProgressRef,
  floorMatRef,
  wallMatRef,
}: AtmosphereRigProps) {
  const { scene } = useThree();
  const fogRef = useRef<THREE.FogExp2>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const bgColor = useMemo(() => new THREE.Color("#060c1f"), []);

  const sampled = useMemo<SampledAtmosphere>(
    () => ({
      bg: new THREE.Color("#060c1f"),
      fog: new THREE.Color("#060c1f"),
      fogDensity: 0.017,
      ambientIntensity: 0.55,
      keyIntensity: 1.9,
      wallColor: new THREE.Color("#0d1a38"),
      floorColor: new THREE.Color("#071026"),
      floorRoughness: 0.24,
      floorMetalness: 0.56,
    }),
    []
  );

  // Attach directional light target to scene graph so shadows follow the camera cleanly
  useEffect(() => {
    const light = keyLightRef.current;
    if (!light) return;
    scene.add(light.target);
    return () => {
      scene.remove(light.target);
    };
  }, [scene]);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    sampleAtmosphere(scrollProgressRef.current, sampled);
    const smooth = 1 - Math.exp(-dt * 4.5);

    bgColor.lerp(sampled.bg, smooth);
    scene.background = bgColor;

    if (fogRef.current) {
      fogRef.current.color.lerp(sampled.fog, smooth);
      fogRef.current.density = THREE.MathUtils.lerp(
        fogRef.current.density,
        sampled.fogDensity,
        smooth
      );
    }

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        sampled.ambientIntensity,
        smooth
      );
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        sampled.keyIntensity,
        smooth
      );
      keyLightRef.current.position.set(8, 17, camera.position.z + 6);
      keyLightRef.current.target.position.set(0, 0, camera.position.z - 12);
      keyLightRef.current.target.updateMatrixWorld();
    }

    if (floorMatRef.current) {
      floorMatRef.current.color.lerp(sampled.floorColor, smooth);
      floorMatRef.current.roughness = THREE.MathUtils.lerp(
        floorMatRef.current.roughness,
        sampled.floorRoughness,
        smooth
      );
      floorMatRef.current.metalness = THREE.MathUtils.lerp(
        floorMatRef.current.metalness,
        sampled.floorMetalness,
        smooth
      );
    }

    if (wallMatRef.current) {
      wallMatRef.current.color.lerp(sampled.wallColor, smooth);
    }
  });

  return (
    <>
      <fogExp2 ref={fogRef} attach="fog" args={["#060c1f", 0.017]} />
      <ambientLight ref={ambientRef} intensity={0.55} color="#cbd5e1" />
      <hemisphereLight args={["#38bdf8", "#1e1b4b", 0.65]} />

      {/* Architectural daylight key casting soft grounded shadows */}
      <directionalLight
        ref={keyLightRef}
        position={[8, 17, 22]}
        intensity={1.9}
        color="#e0f2fe"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={72}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0004}
      />

      {/* Rich violet / cyan architectural fill */}
      <directionalLight position={[-12, 10, -25]} intensity={1.05} color="#818cf8" />

      {/* Procedural colorful studio softboxes (electric blue, cyan, violet) */}
      <Environment resolution={256} frames={1} environmentIntensity={0.95}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[0, 14, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[30, 8, 1]}
          color="#bae6fd"
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          position={[-10, 6, 4]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[18, 6, 1]}
          color="#38bdf8"
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          position={[10, 6, -4]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[18, 6, 1]}
          color="#a78bfa"
        />
        <Lightformer
          form="circle"
          intensity={0.9}
          position={[0, -6, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={24}
          color="#1e3a8a"
        />
      </Environment>
    </>
  );
}
