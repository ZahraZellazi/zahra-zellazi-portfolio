"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { AtmosphereRig } from "@/components/world/AtmosphereRig";
import { ReflectiveFloor } from "@/components/world/ReflectiveFloor";
import { DataParticles } from "@/components/world/DataParticles";
import { CameraRig } from "@/components/world/CameraRig";
import { EnterThreshold } from "@/components/world/zones/EnterThreshold";
import { DiscoverAtrium } from "@/components/world/zones/DiscoverAtrium";
import { JourneyColonnade } from "@/components/world/zones/JourneyColonnade";
import { ExploreConstellation } from "@/components/world/zones/ExploreConstellation";
import { BuildPavilions } from "@/components/world/zones/BuildPavilions";
import { ConnectSanctuary } from "@/components/world/zones/ConnectSanctuary";
import { FallbackStage } from "@/components/world/FallbackStage";
import type { LabDomainId } from "@/data/portfolio";

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface GlassObservatoryProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  focusOverrideRef: React.MutableRefObject<{
    cam: THREE.Vector3;
    lookAt: THREE.Vector3;
  } | null>;
  tone: "light" | "dark";
  reducedMotion: boolean;
  activeMilestoneId: string | null;
  activeDomainId: LabDomainId;
  activeProjectId: string | null;
  onSelectMilestone: (id: string) => void;
  onSelectDomain: (id: LabDomainId) => void;
  onOpenProject: (id: string) => void;
}

export function GlassObservatory({
  scrollProgressRef,
  pointerRef,
  focusOverrideRef,
  tone,
  reducedMotion,
  activeMilestoneId,
  activeDomainId,
  activeProjectId,
  onSelectMilestone,
  onSelectDomain,
  onOpenProject,
}: GlassObservatoryProps) {
  const floorMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onMq);

    // Pause WebGL render loop automatically when tab is hidden
    const onVis = () => setIsVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  if (!webglSupported) {
    return <FallbackStage tone={tone} />;
  }

  return (
    <div
      className="fixed inset-0 z-0 h-screen w-screen"
      aria-hidden="true"
    >
      <WebGLErrorBoundary fallback={<FallbackStage tone={tone} />}>
        <Canvas
          shadows={isMobile ? false : "soft"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 2.0, 17.5], fov: isMobile ? 46 : 38, near: 0.1, far: 180 }}
          frameloop={isVisible ? "always" : "never"}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.04,
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <AtmosphereRig
            scrollProgressRef={scrollProgressRef}
            floorMatRef={floorMatRef}
          />
          <ReflectiveFloor floorMatRef={floorMatRef} />
          <DataParticles
            count={isMobile ? 850 : 1800}
            scrollProgressRef={scrollProgressRef}
          />

          <CameraRig
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            focusOverrideRef={focusOverrideRef}
            reducedMotion={reducedMotion}
          />

          {/* Six connected architectural zones forming one continuous world */}
          <EnterThreshold scrollProgressRef={scrollProgressRef} />
          <DiscoverAtrium />
          <JourneyColonnade
            activeMilestoneId={activeMilestoneId}
            onSelectMilestone={onSelectMilestone}
          />
          <ExploreConstellation
            activeDomainId={activeDomainId}
            onSelectDomain={onSelectDomain}
          />
          <BuildPavilions
            activeProjectId={activeProjectId}
            onOpenProject={onOpenProject}
          />
          <ConnectSanctuary />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
