"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { WORLD_SCENES, type WorldSceneId } from "@/components/world/sceneConfig";
import { cn } from "@/lib/utils";

interface ObservatoryHUDProps {
  activeSceneId: WorldSceneId;
  tone: "light" | "dark";
  progress: number;
  onJumpToScene: (sceneId: WorldSceneId) => void;
}

export function ObservatoryHUD({
  activeSceneId,
  progress,
  onJumpToScene,
}: ObservatoryHUDProps) {
  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex h-[80px] items-center justify-between px-5 sm:px-10">
        {/* Brand monogram */}
        <button
          type="button"
          onClick={() => onJumpToScene("enter")}
          className="pointer-events-auto flex items-center gap-3 text-white transition-opacity hover:opacity-90"
          aria-label="Return to top"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/40 bg-gradient-to-br from-sky-500/25 via-indigo-500/20 to-violet-500/25 text-sm font-extrabold tracking-tight text-white shadow-lg shadow-sky-900/30 backdrop-blur-md">
            {SITE_CONFIG.monogram}
          </span>
          <span className="hidden font-semibold tracking-tight text-white sm:inline-block">
            {SITE_CONFIG.name}
          </span>
        </button>

        {/* Clear section navigation */}
        <nav
          aria-label="Portfolio sections"
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-white/15 bg-[#09132b]/75 p-1.5 shadow-xl shadow-slate-950/35 backdrop-blur-xl lg:flex"
        >
          {WORLD_SCENES.map((scene) => {
            const active = scene.id === activeSceneId;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => onJumpToScene(scene.id)}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200",
                  active
                    ? "bg-gradient-to-r from-sky-400 to-violet-400 text-slate-950 shadow-md shadow-sky-500/25"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                )}
              >
                {scene.label}
              </button>
            );
          })}
        </nav>

        {/* Primary CTA */}
        <button
          type="button"
          onClick={() => onJumpToScene("beyond")}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 px-5 py-2.5 text-[13px] font-bold text-slate-950 shadow-lg shadow-sky-500/25 transition-transform hover:-translate-y-0.5"
        >
          Contact
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </header>

      {/* Right spatial progress dots */}
      <aside
        aria-label="Scroll progress"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        {WORLD_SCENES.map((scene) => {
          const active = scene.id === activeSceneId;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onJumpToScene(scene.id)}
              title={scene.label}
              aria-label={`Jump to ${scene.label}`}
              className="group p-1"
            >
              <span
                className={cn(
                  "block rounded-full transition-all duration-300",
                  active
                    ? "h-7 w-1.5 bg-gradient-to-b from-cyan-300 to-violet-400 shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                    : "h-2 w-2 bg-white/30 group-hover:bg-sky-300"
                )}
              />
            </button>
          );
        })}
      </aside>

      {/* Bottom luminous progress line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[3px] bg-white/10"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400"
          style={{ transform: `scaleX(${Math.max(0.01, Math.min(1, progress))})` }}
        />
      </div>
    </>
  );
}
