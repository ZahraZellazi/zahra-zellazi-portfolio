"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { AtmosphereRig } from "@/components/world/AtmosphereRig";
import { MuseumShell } from "@/components/world/MuseumShell";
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
  const wallMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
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
    <div className="fixed inset-0 z-0 h-screen w-screen" aria-hidden="true">
      <WebGLErrorBoundary fallback={<FallbackStage tone={tone} />}>
        <Canvas
          shadows={isMobile ? false : "soft"}
          dpr={[1, 1.5]}
          camera={{
            position: [0, 2.3, 18.5],
            fov: isMobile ? 52 : 42,
            near: 0.1,
            far: 210,
          }}
          frameloop={isVisible ? "always" : "never"}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <AtmosphereRig
            scrollProgressRef={scrollProgressRef}
            floorMatRef={floorMatRef}
            wallMatRef={wallMatRef}
          />

          {/* Continuous Museum Architectural Shell */}
          <MuseumShell wallMatRef={wallMatRef} floorMatRef={floorMatRef} />

          <CameraRig
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            focusOverrideRef={focusOverrideRef}
            reducedMotion={reducedMotion}
          />

          {/* Six Connected Architectural Environments */}
          <EnterThreshold
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
          />
          <DiscoverAtrium reducedMotion={reducedMotion} />
          <JourneyColonnade
            activeMilestoneId={activeMilestoneId}
            onSelectMilestone={onSelectMilestone}
          />
          <ExploreConstellation
            activeDomainId={activeDomainId}
            onSelectDomain={onSelectDomain}
            reducedMotion={reducedMotion}
          />
          <BuildPavilions
            activeProjectId={activeProjectId}
            onOpenProject={onOpenProject}
            reducedMotion={reducedMotion}
          />
          <ConnectSanctuary />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
