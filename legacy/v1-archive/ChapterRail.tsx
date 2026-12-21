"use client";

import React from "react";
import { CHAPTERS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ChapterRailProps {
  activeChapter: string;
}

export function ChapterRail({ activeChapter }: ChapterRailProps) {
  return (
    <aside
      aria-label="Chapter quick navigation"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = activeChapter === chapter.id;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            aria-label={`Jump to chapter ${chapter.number}: ${chapter.label}`}
            aria-current={isActive ? "location" : undefined}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={cn(
                "font-tech text-[9px] tracking-[0.16em] uppercase transition-all duration-200",
                isActive
                  ? "translate-x-0 text-[var(--accent-ice)] opacity-100"
                  : "translate-x-1 text-[var(--fg-subtle)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              )}
            >
              {chapter.number} {chapter.shortLabel}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isActive
                  ? "h-5 w-1 bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]"
                  : "h-1.5 w-1.5 bg-[var(--border-strong)] group-hover:bg-[var(--accent-ice)]"
              )}
            />
          </a>
        );
      })}
    </aside>
  );
}
