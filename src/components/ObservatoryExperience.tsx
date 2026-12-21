"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import {
  getSceneAtProgress,
  MONUMENT_POSITIONS,
  PAVILION_POSITIONS,
  WORLD_SCENES,
  type WorldSceneId,
} from "@/components/world/sceneConfig";
import { ObservatoryHUD } from "@/components/overlay/ObservatoryHUD";
import { SceneOverlays } from "@/components/overlay/SceneOverlays";
import { DetailSheets } from "@/components/overlay/DetailSheets";
import { FallbackStage } from "@/components/world/FallbackStage";
import type { LabDomainId } from "@/data/portfolio";

const GlassObservatory = dynamic(
  () => import("@/components/world/GlassObservatory").then((m) => m.GlassObservatory),
  {
    ssr: false,
    loading: () => <FallbackStage tone="light" />,
  }
);

export function ObservatoryExperience() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const focusOverrideRef = useRef<{ cam: THREE.Vector3; lookAt: THREE.Vector3 } | null>(
    null
  );

  const [activeSceneId, setActiveSceneId] = useState<WorldSceneId>("enter");
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [uiProgress, setUiProgress] = useState(0);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(3);
  const [activeDomainId, setActiveDomainId] = useState<LabDomainId>("ai-llms");
  const [activePavilionIdx, setActivePavilionIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string | null>(null);

  // Sync reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Gentle global pointer tracking for camera parallax
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Master GSAP ScrollTrigger driving the persistent 3D world spline
  useEffect(() => {
    const track = scrollTrackRef.current;
    if (!track) return;
    gsap.registerPlugin(ScrollTrigger);

    let lastScene: WorldSceneId = "enter";
    let lastMilestone = 3;
    let lastPavilion = 0;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: reducedMotion ? false : 0.9,
      onUpdate: (self) => {
        const p = self.progress;
        scrollProgressRef.current = p;
        setUiProgress(p);

        const scene = getSceneAtProgress(p);
        if (scene.id !== lastScene) {
          lastScene = scene.id;
          setActiveSceneId(scene.id);
          setTone(scene.tone);
        }

        // Update closest milestone while inside Journey zone
        if (scene.id === "journey") {
          let bestIdx = 0;
          let bestDist = Infinity;
          MONUMENT_POSITIONS.forEach((m, idx) => {
            const d = Math.abs(p - m.progress);
            if (d < bestDist) {
              bestDist = d;
              bestIdx = idx;
            }
          });
          if (bestIdx !== lastMilestone) {
            lastMilestone = bestIdx;
            setActiveMilestoneIdx(bestIdx);
          }
        }

        // Update closest pavilion while inside Build zone
        if (scene.id === "build") {
          let bestIdx = 0;
          let bestDist = Infinity;
          PAVILION_POSITIONS.forEach((pv, idx) => {
            const d = Math.abs(p - pv.progress);
            if (d < bestDist) {
              bestDist = d;
              bestIdx = idx;
            }
          });
          if (bestIdx !== lastPavilion) {
            lastPavilion = bestIdx;
            setActivePavilionIdx(bestIdx);
          }
        }
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  const scrollToProgress = useCallback((progress: number) => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    window.scrollTo({
      top: progress * maxScroll,
      behavior: "smooth",
    });
  }, []);

  const handleJumpToScene = useCallback(
    (sceneId: WorldSceneId) => {
      const target = WORLD_SCENES.find((s) => s.id === sceneId);
      if (!target) return;
      focusOverrideRef.current = null;
      setSelectedProjectId(null);
      setSelectedMilestoneId(null);
      scrollToProgress(target.anchorProgress);
    },
    [scrollToProgress]
  );

  const handleSelectMilestone = useCallback(
    (id: string) => {
      const idx = MONUMENT_POSITIONS.findIndex((m) => m.id === id);
      if (idx >= 0) {
        setActiveMilestoneIdx(idx);
        scrollToProgress(MONUMENT_POSITIONS[idx].progress);
      }
      setSelectedProjectId(null);
      setSelectedMilestoneId(id);
    },
    [scrollToProgress]
  );

  const handleSelectDomain = useCallback((id: LabDomainId) => {
    setActiveDomainId(id);
  }, []);

  const handleOpenProject = useCallback(
    (id: string) => {
      const idx = PAVILION_POSITIONS.findIndex((p) => p.id === id);
      if (idx >= 0) {
        setActivePavilionIdx(idx);
        scrollToProgress(PAVILION_POSITIONS[idx].progress);
      }
      setSelectedMilestoneId(null);
      setSelectedProjectId(id);
    },
    [scrollToProgress]
  );

  const handleCloseSheets = useCallback(() => {
    setSelectedProjectId(null);
    setSelectedMilestoneId(null);
    focusOverrideRef.current = null;
  }, []);

  return (
    <main
      id="main-content"
      className="relative min-h-screen w-full overflow-x-clip"
      aria-label="Beyond the Interface — Interactive 3D Portfolio of Zahra Zellazi"
    >
      {/* Persistent full-viewport 3D Observatory */}
      <GlassObservatory
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        focusOverrideRef={focusOverrideRef}
        tone={tone}
        reducedMotion={reducedMotion}
        activeMilestoneId={selectedMilestoneId}
        activeDomainId={activeDomainId}
        activeProjectId={selectedProjectId}
        onSelectMilestone={handleSelectMilestone}
        onSelectDomain={handleSelectDomain}
        onOpenProject={handleOpenProject}
      />

      {/* Minimal adaptive HUD */}
      <ObservatoryHUD
        activeSceneId={activeSceneId}
        tone={tone}
        progress={uiProgress}
        onJumpToScene={handleJumpToScene}
      />

      {/* Integrated editorial HTML overlays */}
      <SceneOverlays
        activeSceneId={activeSceneId}
        activeMilestoneIdx={activeMilestoneIdx}
        activeDomainId={activeDomainId}
        activePavilionIdx={activePavilionIdx}
        onJumpToScene={handleJumpToScene}
        onSelectMilestone={handleSelectMilestone}
        onSelectDomain={handleSelectDomain}
        onOpenProject={handleOpenProject}
      />

      {/* Accessible dossier drawers */}
      <DetailSheets
        selectedProjectId={selectedProjectId}
        selectedMilestoneId={selectedMilestoneId}
        onClose={handleCloseSheets}
        onOpenProject={handleOpenProject}
      />

      {/* Continuous virtual scroll track (920vh) with semantic landmarks */}
      <div
        ref={scrollTrackRef}
        className="relative z-10 w-full pointer-events-none"
        style={{ height: "920vh" }}
      >
        {WORLD_SCENES.map((scene) => {
          const spanVh = (scene.range[1] - scene.range[0]) * 920;
          return (
            <section
              key={scene.id}
              id={scene.id}
              aria-label={`Scene ${scene.index}: ${scene.label}`}
              style={{ height: `${spanVh}vh` }}
              className="w-full"
            />
          );
        })}
      </div>
    </main>
  );
}
