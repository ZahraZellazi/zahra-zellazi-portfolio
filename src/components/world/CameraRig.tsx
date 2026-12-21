"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CAMERA_PATH, LOOK_AT_PATH } from "@/components/world/sceneConfig";

interface CameraRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  focusOverrideRef: React.MutableRefObject<{
    cam: THREE.Vector3;
    lookAt: THREE.Vector3;
  } | null>;
  reducedMotion?: boolean;
}

export function CameraRig({
  scrollProgressRef,
  pointerRef,
  focusOverrideRef,
  reducedMotion = false,
}: CameraRigProps) {
  const desiredPos = useMemo(() => new THREE.Vector3(0, 2, 17.5), []);
  const desiredLook = useMemo(() => new THREE.Vector3(0, 1.5, 0), []);
  const currentLook = useRef(new THREE.Vector3(0, 1.5, 0));
  const smoothPointer = useRef({ x: 0, y: 0 });

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const smooth = reducedMotion ? 1 : 1 - Math.exp(-dt * 4.2);

    const t = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const override = focusOverrideRef.current;

    if (override) {
      desiredPos.copy(override.cam);
      desiredLook.copy(override.lookAt);
    } else {
      CAMERA_PATH.getPointAt(t, desiredPos);
      LOOK_AT_PATH.getPointAt(t, desiredLook);
    }

    // Subtle pointer parallax for tactile spatial depth
    if (!reducedMotion) {
      smoothPointer.current.x = THREE.MathUtils.lerp(
        smoothPointer.current.x,
        pointerRef.current.x,
        1 - Math.exp(-dt * 3.5)
      );
      smoothPointer.current.y = THREE.MathUtils.lerp(
        smoothPointer.current.y,
        pointerRef.current.y,
        1 - Math.exp(-dt * 3.5)
      );

      desiredPos.x += smoothPointer.current.x * 0.65;
      desiredPos.y += -smoothPointer.current.y * 0.35;
      desiredLook.x += smoothPointer.current.x * 0.25;
      desiredLook.y += -smoothPointer.current.y * 0.16;
    }

    camera.position.lerp(desiredPos, smooth);
    currentLook.current.lerp(desiredLook, smooth);
    camera.lookAt(currentLook.current);
  });

  return null;
}
