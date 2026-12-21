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
  tone,
  progress,
  onJumpToScene,
}: ObservatoryHUDProps) {
  const isLight = tone === "light";

  return (
    <>
      {/* Minimal top bar seamlessly integrated into the 3D atmosphere */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex h-[72px] items-center justify-between px-6 sm:px-10">
        <button
          type="button"
          onClick={() => onJumpToScene("enter")}
          className={cn(
            "pointer-events-auto flex items-center gap-3 transition-colors duration-500",
            isLight ? "text-[#0b1830]" : "text-[#eef4ff]"
          )}
          aria-label="Return to entrance"
        >
          <span
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold tracking-tighter backdrop-blur-md transition-colors duration-500",
              isLight
                ? "border-[#0b1830]/20 bg-white/55 text-[#0b1830]"
                : "border-white/25 bg-white/10 text-white"
            )}
          >
            {SITE_CONFIG.monogram}
          </span>
          <span
            className={cn(
              "hidden font-tech text-[10px] tracking-[0.22em] uppercase transition-colors duration-500 sm:inline-block",
              isLight ? "text-[#2c436b]" : "text-[#b6ccf0]"
            )}
          >
            {SITE_CONFIG.concept}
          </span>
        </button>

        {/* Minimal horizontal chapter indicator (desktop) */}
        <nav
          aria-label="3D world chapters"
          className={cn(
            "pointer-events-auto hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-md transition-colors duration-500 lg:flex",
            isLight
              ? "border-[#0b1830]/12 bg-white/55"
              : "border-white/15 bg-[#08152b]/45"
          )}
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
                  "rounded-full px-3 py-1 font-tech text-[10px] tracking-[0.12em] uppercase transition-all",
                  active
                    ? isLight
                      ? "bg-[#0b1830] text-white"
                      : "bg-white/90 text-[#091833]"
                    : isLight
                      ? "text-[#30486e] hover:text-[#0b1830]"
                      : "text-[#a9c2e8] hover:text-white"
                )}
              >
                {scene.index} {scene.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => onJumpToScene("connect")}
          className={cn(
            "pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] font-semibold backdrop-blur-md transition-all duration-500",
            isLight
              ? "border-[#0b1830]/20 bg-[#0b1830] text-white hover:bg-[#193563]"
              : "border-white/25 bg-white/90 text-[#091833] hover:bg-white"
          )}
        >
          Connect
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </header>

      {/* Whisper-quiet right-side progress rail */}
      <aside
        aria-label="Scroll progress"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex"
      >
        {WORLD_SCENES.map((scene) => {
          const active = scene.id === activeSceneId;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onJumpToScene(scene.id)}
              title={`${scene.index} — ${scene.label}`}
              aria-label={`Jump to ${scene.label}`}
              className="group p-1"
            >
              <span
                className={cn(
                  "block rounded-full transition-all duration-300",
                  active
                    ? isLight
                      ? "h-6 w-1 bg-[#0b1830]"
                      : "h-6 w-1 bg-[#9ecaff] shadow-[0_0_12px_rgba(158,202,255,0.8)]"
                    : isLight
                      ? "h-1.5 w-1.5 bg-[#0b1830]/30 group-hover:bg-[#0b1830]/70"
                      : "h-1.5 w-1.5 bg-white/30 group-hover:bg-white/75"
                )}
              />
            </button>
          );
        })}
      </aside>

      {/* Hairline bottom scroll progress bar */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[2px]",
          isLight ? "bg-[#0b1830]/8" : "bg-white/10"
        )}
      >
        <div
          className={cn(
            "h-full origin-left transition-colors duration-500",
            isLight ? "bg-[#1a4387]" : "bg-[#8fc2ff]"
          )}
          style={{ transform: `scaleX(${Math.max(0.01, Math.min(1, progress))})` }}
        />
      </div>
    </>
  );
}
