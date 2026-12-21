"use client";

import React from "react";

interface FallbackStageProps {
  tone: "light" | "dark";
}

export function FallbackStage({ tone }: FallbackStageProps) {
  const isLight = tone === "light";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 flex items-center justify-center transition-colors duration-700"
      style={{
        background: isLight
          ? "radial-gradient(ellipse 80% 60% at 50% 42%, #f4f7fc 0%, #dce6f4 62%, #c9d8ec 100%)"
          : "radial-gradient(ellipse 80% 60% at 50% 42%, #193663 0%, #0d1d3b 58%, #071124 100%)",
      }}
    >
      <svg viewBox="0 0 800 500" className="h-full w-full max-w-[1100px] opacity-65">
        <defs>
          <radialGradient id="obs-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isLight ? "#7db5ff" : "#a8d2ff"} stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7db5ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="400" cy="240" r="190" fill="url(#obs-core)" />
        <ellipse
          cx="400"
          cy="240"
          rx="210"
          ry="210"
          fill="none"
          stroke={isLight ? "#1b3a6c" : "#cfe2ff"}
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <ellipse
          cx="400"
          cy="240"
          rx="280"
          ry="92"
          transform="rotate(-14 400 240)"
          fill="none"
          stroke={isLight ? "#2a64bf" : "#7db8ff"}
          strokeOpacity="0.3"
        />
        <polygon
          points="400,130 495,185 495,295 400,350 305,295 305,185"
          fill={isLight ? "rgba(255,255,255,0.45)" : "rgba(125,184,255,0.12)"}
          stroke={isLight ? "#2a64bf" : "#b8d9ff"}
          strokeOpacity="0.55"
        />
      </svg>
    </div>
  );
}
