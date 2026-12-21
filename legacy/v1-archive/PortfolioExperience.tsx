"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CHAPTERS } from "@/data/portfolio";
import { ChapterNav } from "@/components/ui/ChapterNav";
import { ChapterRail } from "@/components/ui/ChapterRail";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { EntranceChapter } from "@/components/chapters/EntranceChapter";
import { EngineerChapter } from "@/components/chapters/EngineerChapter";
import { JourneyChapter } from "@/components/chapters/JourneyChapter";
import { LabChapter } from "@/components/chapters/LabChapter";
import { WorkChapter } from "@/components/chapters/WorkChapter";
import { BeyondChapter } from "@/components/chapters/BeyondChapter";
import { ConnectChapter } from "@/components/chapters/ConnectChapter";

export function PortfolioExperience() {
  const [activeChapter, setActiveChapter] = useState<string>("entrance");
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    "ai-sourcing-hub"
  );

  useEffect(() => {
    const sections = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -40% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleToggleProject = useCallback((projectId: string) => {
    setExpandedProjectId((prev) => (prev === projectId ? null : projectId));
  }, []);

  const handleSelectProject = useCallback((projectId: string) => {
    setExpandedProjectId(projectId);
    // Allow React to open the accordion slightly before scrolling accurately
    requestAnimationFrame(() => {
      const target = document.getElementById(`project-${projectId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }, []);

  return (
    <>
      <CustomCursor />
      <ChapterNav activeChapter={activeChapter} />
      <ChapterRail activeChapter={activeChapter} />
      <main id="main-content" className="relative">
        <EntranceChapter />
        <EngineerChapter />
        <JourneyChapter onSelectProject={handleSelectProject} />
        <LabChapter onSelectProject={handleSelectProject} />
        <WorkChapter
          expandedProjectId={expandedProjectId}
          onToggleProject={handleToggleProject}
        />
        <BeyondChapter />
        <ConnectChapter />
      </main>
    </>
  );
}
