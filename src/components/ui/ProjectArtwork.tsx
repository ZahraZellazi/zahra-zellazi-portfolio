"use client";

import React from "react";
import type { ProjectItem } from "@/data/projects";

/**
 * Original, clearly illustrative SVG visualizations for every project in the
 * 11-project archive. Never presented as real product screenshots.
 */
export function ProjectArtwork({
  type,
  compact = false,
}: {
  type: ProjectItem["visualType"];
  compact?: boolean;
}) {
  const h = compact ? "h-40" : "h-56 sm:h-64";

  const PALETTES: Record<ProjectItem["visualType"], string> = {
    recruitment: "from-[#1e3a8a] via-[#4c1d95] to-[#0f172a]",
    tactics: "from-[#065f46] via-[#0e7490] to-[#0f172a]",
    flight: "from-[#0c4a6e] via-[#1d4ed8] to-[#312e81]",
    terrace: "from-[#9a3412] via-[#ea580c] to-[#1e1b4b]",
    emotion: "from-[#6d28d9] via-[#db2777] to-[#0f172a]",
    forecast: "from-[#1d4ed8] via-[#0284c7] to-[#134e4a]",
    cancer: "from-[#be123c] via-[#7e22ce] to-[#0f172a]",
    churn: "from-[#b45309] via-[#dc2626] to-[#1e293b]",
    emissions: "from-[#3f6212] via-[#0f766e] to-[#0f172a]",
    restaurant: "from-[#c2410c] via-[#d97706] to-[#3b0764]",
    insurance: "from-[#1e40af] via-[#4f46e5] to-[#0f172a]",
  };

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-br p-3 ${PALETTES[type]} ${h}`}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4) 0%, transparent 45%), linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 24px 24px, 24px 24px",
        }}
      />

      <svg viewBox="0 0 360 150" className="relative z-10 h-full w-full">
        {type === "recruitment" && (
          <>
            <rect x="18" y="42" width="76" height="66" rx="10" fill="rgba(255,255,255,0.14)" stroke="#93c5fd" />
            <text x="56" y="72" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">OCR</text>
            <text x="56" y="88" textAnchor="middle" fill="#bfdbfe" fontSize="8">CV Parse</text>
            <path d="M94 75 L138 75" stroke="#38bdf8" strokeWidth="2.5" />
            <rect x="138" y="34" width="84" height="82" rx="12" fill="rgba(255,255,255,0.16)" stroke="#c4b5fd" />
            <text x="180" y="72" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">FAISS</text>
            <text x="180" y="89" textAnchor="middle" fill="#ddd6fe" fontSize="8">Dense Index</text>
            <path d="M222 75 L264 75" stroke="#a78bfa" strokeWidth="2.5" />
            <rect x="264" y="42" width="78" height="66" rx="10" fill="rgba(56,189,248,0.22)" stroke="#7dd3fc" />
            <text x="303" y="72" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Llama 3</text>
            <text x="303" y="88" textAnchor="middle" fill="#a7f3d0" fontSize="8">RAG</text>
          </>
        )}

        {type === "tactics" && (
          <>
            <rect x="26" y="20" width="308" height="104" rx="10" fill="rgba(0,0,0,0.2)" stroke="#6ee7b7" strokeWidth="1.4" />
            <line x1="180" y1="20" x2="180" y2="124" stroke="#a7f3d0" strokeOpacity="0.45" strokeDasharray="4 4" />
            <circle cx="180" cy="72" r="24" fill="none" stroke="#a7f3d0" strokeOpacity="0.45" />
            <rect x="78" y="48" width="26" height="26" rx="4" fill="none" stroke="#38bdf8" strokeWidth="2" />
            <path d="M104 61 Q145 38 182 70" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
            <rect x="234" y="44" width="28" height="28" rx="4" fill="none" stroke="#a3e635" strokeWidth="2" />
            <circle cx="248" cy="58" r="4" fill="#a3e635" />
            <rect x="26" y="132" width="308" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
            <rect x="86" y="132" width="54" height="6" rx="3" fill="#38bdf8" />
            <rect x="218" y="132" width="48" height="6" rx="3" fill="#a3e635" />
          </>
        )}

        {type === "flight" && (
          <>
            <line x1="30" y1="118" x2="332" y2="118" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            <path d="M30 108 C88 102, 132 72, 180 62 C230 50, 274 84, 332 34 L332 118 L30 118 Z" fill="rgba(56,189,248,0.22)" />
            <path d="M30 108 C88 102, 132 72, 180 62 C230 50, 274 84, 332 34" fill="none" stroke="#7dd3fc" strokeWidth="3" />
            <line x1="30" y1="70" x2="332" y2="70" stroke="#fbbf24" strokeDasharray="5 4" strokeWidth="1.5" />
            <circle cx="180" cy="62" r="5" fill="#fff" />
            <circle cx="290" cy="58" r="5" fill="#a3e635" />
          </>
        )}

        {type === "terrace" && (
          <>
            {[
              [82, 54, 18, 0.7],
              [136, 82, 26, 0.8],
              [192, 62, 32, 0.9],
              [248, 86, 20, 0.65],
              [162, 108, 16, 0.6],
            ].map(([cx, cy, r, op], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={r} fill="#fdba74" fillOpacity={Number(op) * 0.35} stroke="#ffedd5" />
                <circle cx={cx} cy={cy} r="4" fill="#fff" />
              </g>
            ))}
          </>
        )}

        {type === "emotion" && (
          <>
            {Array.from({ length: 28 }).map((_, i) => {
              const bh = 18 + Math.abs(Math.sin(i * 0.65)) * 84;
              return (
                <rect
                  key={i}
                  x={28 + i * 11}
                  y={75 - bh / 2}
                  width="6"
                  height={bh}
                  rx="3"
                  fill={i % 3 === 0 ? "#f472b6" : i % 2 === 0 ? "#c4b5fd" : "#38bdf8"}
                />
              );
            })}
          </>
        )}

        {type === "forecast" && (
          <>
            <path d="M24 106 L88 92 L148 98 L210 64" fill="none" stroke="#fff" strokeWidth="3" />
            <path d="M210 64 L272 52 L336 32" fill="none" stroke="#a3e635" strokeWidth="3" strokeDasharray="6 4" />
            <polygon points="210,64 336,16 336,56" fill="#a3e635" fillOpacity="0.22" />
            <line x1="210" y1="20" x2="210" y2="128" stroke="rgba(255,255,255,0.4)" strokeDasharray="3 3" />
          </>
        )}

        {type === "cancer" && (
          <>
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4, 5].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={56 + c * 42}
                  y={20 + r * 28}
                  width="34"
                  height="22"
                  rx="5"
                  fill={(r + c) % 3 === 0 ? "#fb7185" : "#c084fc"}
                  fillOpacity={0.28 + ((r * 3 + c) % 4) * 0.14}
                  stroke="rgba(255,255,255,0.22)"
                />
              ))
            )}
          </>
        )}

        {type === "churn" && (
          <>
            {[
              { x: 52, h: 92, c: "#34d399" },
              { x: 108, h: 74, c: "#fbbf24" },
              { x: 164, h: 56, c: "#fb923c" },
              { x: 220, h: 38, c: "#f87171" },
              { x: 276, h: 24, c: "#ef4444" },
            ].map((b, i) => (
              <rect key={i} x={b.x} y={122 - b.h} width="34" height={b.h} rx="6" fill={b.c} fillOpacity="0.88" />
            ))}
          </>
        )}

        {type === "emissions" && (
          <>
            {[
              { x: 46, h: 48 },
              { x: 96, h: 76 },
              { x: 146, h: 98 },
              { x: 196, h: 82 },
              { x: 246, h: 58 },
              { x: 296, h: 42 },
            ].map((b, i) => (
              <rect key={i} x={b.x} y={122 - b.h} width="28" height={b.h} rx="14" fill="#a3e635" fillOpacity={0.55 + (i % 3) * 0.14} />
            ))}
          </>
        )}

        {type === "restaurant" && (
          <>
            <circle cx="115" cy="74" r="40" fill="#fb923c" fillOpacity="0.35" stroke="#fed7aa" strokeWidth="2" />
            <circle cx="180" cy="64" r="32" fill="#facc15" fillOpacity="0.35" stroke="#fef08a" strokeWidth="2" />
            <circle cx="242" cy="84" r="36" fill="#c084fc" fillOpacity="0.35" stroke="#e9d5ff" strokeWidth="2" />
            <text x="115" y="78" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">Service</text>
            <text x="180" y="68" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">Quality</text>
            <text x="242" y="88" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">Reviews</text>
          </>
        )}

        {type === "insurance" && (
          <>
            <rect x="64" y="24" width="96" height="104" rx="14" fill="rgba(255,255,255,0.14)" stroke="#93c5fd" strokeWidth="1.6" />
            <rect x="178" y="34" width="122" height="84" rx="12" fill="rgba(255,255,255,0.12)" stroke="#c4b5fd" strokeWidth="1.6" />
            <rect x="78" y="42" width="68" height="12" rx="4" fill="#38bdf8" fillOpacity="0.8" />
            <rect x="78" y="62" width="52" height="8" rx="4" fill="rgba(255,255,255,0.45)" />
            <rect x="194" y="50" width="90" height="12" rx="4" fill="#a78bfa" fillOpacity="0.8" />
            <rect x="194" y="70" width="74" height="8" rx="4" fill="rgba(255,255,255,0.45)" />
          </>
        )}
      </svg>

      <span className="absolute bottom-2 right-3 font-tech text-[10px] tracking-[0.1em] text-white/65 uppercase">
        Illustration
      </span>
    </div>
  );
}
