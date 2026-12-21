"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { sampleAtmosphere } from "@/components/world/sceneConfig";

interface AtmosphereRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  floorMatRef: React.RefObject<THREE.MeshStandardMaterial | null>;
}

export function AtmosphereRig({ scrollProgressRef, floorMatRef }: AtmosphereRigProps) {
  const { scene } = useThree();
  const fogRef = useRef<THREE.FogExp2>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const bgColor = useMemo(() => new THREE.Color("#e8eef6"), []);

  const sampled = useMemo(
    () => ({
      bg: new THREE.Color("#e8eef6"),
      fog: new THREE.Color("#e3ebf5"),
      fogDensity: 0.022,
      ambientIntensity: 0.85,
      keyIntensity: 2.2,
      floorColor: new THREE.Color("#dce5f2"),
      floorMetalness: 0.25,
    }),
    []
  );

  // Ensure the directional light target is attached to the scene graph so shadow frustum tracks the camera cleanly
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
      // Key light gently tracks along Z with camera so shadows stay crisp across all zones
      keyLightRef.current.position.set(10, 16, camera.position.z + 8);
      keyLightRef.current.target.position.set(0, 0, camera.position.z - 10);
      keyLightRef.current.target.updateMatrixWorld();
    }

    if (floorMatRef.current) {
      floorMatRef.current.color.lerp(sampled.floorColor, smooth);
      floorMatRef.current.metalness = THREE.MathUtils.lerp(
        floorMatRef.current.metalness,
        sampled.floorMetalness,
        smooth
      );
    }
  });

  return (
    <>
      <fogExp2 ref={fogRef} attach="fog" args={["#e3ebf5", 0.022]} />
      <ambientLight ref={ambientRef} intensity={0.85} color="#dce7f8" />
      <hemisphereLight args={["#f2f6ff", "#1a2f57", 0.72]} />

      {/* Studio soft directional key light with shadows */}
      <directionalLight
        ref={keyLightRef}
        position={[10, 16, 20]}
        intensity={2.2}
        color="#f5f9ff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={65}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0004}
      />

      {/* Cool icy rim accent */}
      <directionalLight position={[-12, 6, -10]} intensity={0.85} color="#7db8ff" />

      {/* Procedural studio lightformers for realistic glass & silver reflections (zero external HDR fetch) */}
      <Environment resolution={256} frames={1} environmentIntensity={0.85}>
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[0, 12, 4]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[24, 10, 1]}
          color="#f4f8ff"
        />
        <Lightformer
          form="ring"
          intensity={1.6}
          position={[-8, 5, 6]}
          rotation={[0, Math.PI / 3, 0]}
          scale={8}
          color="#a8d1ff"
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[10, 4, -6]}
          rotation={[0, -Math.PI / 2.2, 0]}
          scale={[14, 8, 1]}
          color="#c7c0f6"
        />
        <Lightformer
          form="circle"
          intensity={0.9}
          position={[0, -6, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={22}
          color="#28467a"
        />
      </Environment>
    </>
  );
}
