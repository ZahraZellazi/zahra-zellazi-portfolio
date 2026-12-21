"use client";

import React from "react";
import type { ProjectCaseStudy } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  type: ProjectCaseStudy["diagramType"];
  compact?: boolean;
}

export function ArchitectureDiagram({ type, compact = false }: ArchitectureDiagramProps) {
  const heightClass = compact ? "h-44" : "h-56 sm:h-64";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-deep)]/60 ${heightClass}`}
      aria-hidden="true"
    >
      {/* Subtle grid background */}
      <div
        className="arch-grid absolute inset-0 opacity-75"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 45%, transparent 100%)",
        }}
      />

      {/* Ambient radial wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 65% at 50% 50%, var(--accent-glow), transparent 72%)",
        }}
      />

      {type === "copilot" && (
        <svg viewBox="0 0 420 200" className="font-tech relative z-10 h-full w-full p-4">
          <defs>
            <linearGradient id="cop-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
              <stop offset="50%" stopColor="var(--accent-lavender)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--accent-ice)" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          {/* Flow connectors */}
          <path d="M98 70 L152 70 M98 130 L152 130" stroke="url(#cop-line)" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M236 100 L276 100 M236 70 L276 92 M236 130 L276 108" stroke="url(#cop-line)" strokeWidth="1.2" />
          <path d="M352 100 L388 100" stroke="url(#cop-line)" strokeWidth="1.2" />

          {/* Input nodes */}
          <rect x="20" y="50" width="78" height="40" rx="6" fill="var(--surface-strong)" stroke="var(--border-strong)" />
          <text x="59" y="68" textAnchor="middle" fill="var(--accent-ice)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">CV INPUT</text>
          <text x="59" y="80" textAnchor="middle" fill="var(--fg-muted)" fontSize="7" fontFamily="var(--font-jetbrains-mono), monospace">UNSTRUCTURED</text>

          <rect x="20" y="110" width="78" height="40" rx="6" fill="var(--surface-strong)" stroke="var(--border-strong)" />
          <text x="59" y="128" textAnchor="middle" fill="var(--accent-ice)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">MISSION</text>
          <text x="59" y="140" textAnchor="middle" fill="var(--fg-muted)" fontSize="7" fontFamily="var(--font-jetbrains-mono), monospace">REQUIREMENTS</text>

          {/* Central Extraction / GPT-4.1 */}
          <rect x="152" y="42" width="84" height="116" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeOpacity="0.65" />
          <circle cx="194" cy="76" r="14" fill="none" stroke="var(--accent-lavender)" strokeWidth="1.1" strokeDasharray="4 2" />
          <circle cx="194" cy="76" r="4" fill="var(--accent-ice)" />
          <text x="194" y="108" textAnchor="middle" fill="var(--fg)" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">GPT-4.1</text>
          <text x="194" y="122" textAnchor="middle" fill="var(--fg-muted)" fontSize="6.8" fontFamily="var(--font-jetbrains-mono), monospace">STRUCTURED</text>
          <text x="194" y="133" textAnchor="middle" fill="var(--fg-muted)" fontSize="6.8" fontFamily="var(--font-jetbrains-mono), monospace">EXTRACTION</text>
          <text x="194" y="146" textAnchor="middle" fill="var(--accent)" fontSize="6.5" fontFamily="var(--font-jetbrains-mono), monospace">SCHEMA LOCKED</text>

          {/* Evaluation / Semantic Match */}
          <rect x="276" y="64" width="76" height="72" rx="8" fill="var(--surface-strong)" stroke="var(--accent-lavender)" strokeOpacity="0.65" />
          <text x="314" y="92" textAnchor="middle" fill="var(--accent-ice)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">SEMANTIC</text>
          <text x="314" y="104" textAnchor="middle" fill="var(--accent-ice)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">MATCH</text>
          <text x="314" y="121" textAnchor="middle" fill="var(--fg-muted)" fontSize="6.5" fontFamily="var(--font-jetbrains-mono), monospace">EVAL HARNESS</text>

          {/* Deterministic Output dot */}
          <circle cx="394" cy="100" r="6" fill="var(--status-ok)" fillOpacity="0.85" />
          <circle cx="394" cy="100" r="12" fill="none" stroke="var(--status-ok)" strokeOpacity="0.35" />
          <text x="210" y="182" textAnchor="middle" fill="var(--fg-subtle)" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.6">
            EXTRACT → REASON → EVALUATE → VERIFY
          </text>
        </svg>
      )}

      {type === "lakehouse" && (
        <svg viewBox="0 0 420 200" className="relative z-10 h-full w-full p-4">
          {/* Source cylinders */}
          <ellipse cx="64" cy="64" rx="30" ry="9" fill="var(--surface-strong)" stroke="var(--border-strong)" />
          <path d="M34 64 v26 c0 5 13 9 30 9 s30-4 30-9 v-26" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="64" y="83" textAnchor="middle" fill="var(--accent-ice)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">MySQL</text>

          <ellipse cx="64" cy="126" rx="30" ry="9" fill="var(--surface-strong)" stroke="var(--border-strong)" />
          <path d="M34 126 v26 c0 5 13 9 30 9 s30-4 30-9 v-26" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="64" y="145" textAnchor="middle" fill="var(--accent-lavender)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">MongoDB</text>

          <path d="M98 76 L146 98 M98 138 L146 112" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Stacked Medallion Delta Layers */}
          <g transform="translate(150, 40)">
            {/* Gold */}
            <polygon points="85,0 165,24 85,48 5,24" fill="var(--surface-strong)" stroke="var(--accent-ice)" strokeOpacity="0.85" />
            <text x="85" y="27" textAnchor="middle" fill="var(--accent-ice)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">GOLD · dbt MARTS</text>
            {/* Silver */}
            <polygon points="85,36 165,60 85,84 5,60" fill="var(--surface)" stroke="var(--accent)" strokeOpacity="0.7" />
            <text x="85" y="63" textAnchor="middle" fill="var(--fg-soft)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">SILVER · PySpark</text>
            {/* Bronze */}
            <polygon points="85,72 165,96 85,120 5,96" fill="var(--surface)" stroke="var(--accent-lavender)" strokeOpacity="0.6" />
            <text x="85" y="99" textAnchor="middle" fill="var(--fg-muted)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">BRONZE · RAW DELTA</text>
          </g>

          {/* Serving branch */}
          <path d="M318 64 L350 64 M318 96 L350 116" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="350" y="48" width="52" height="32" rx="5" fill="var(--surface-strong)" stroke="var(--border-strong)" />
          <text x="376" y="67" textAnchor="middle" fill="var(--fg-soft)" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace">BI / SQL</text>
          <rect x="350" y="100" width="52" height="32" rx="5" fill="var(--surface-strong)" stroke="var(--accent-lavender)" strokeOpacity="0.6" />
          <text x="376" y="119" textAnchor="middle" fill="var(--accent-ice)" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace">AI READY</text>

          <text x="210" y="182" textAnchor="middle" fill="var(--fg-subtle)" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.6">
            INGEST · CONFORM · MODEL · SERVE
          </text>
        </svg>
      )}

      {type === "recruitment" && (
        <svg viewBox="0 0 420 200" className="relative z-10 h-full w-full p-4">
          {/* Vector grid lattice */}
          {[0, 1, 2, 3, 4].map((row) =>
            [0, 1, 2, 3, 4, 5, 6].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={155 + col * 18}
                cy={52 + row * 22}
                r={(row + col) % 3 === 0 ? 2.1 : 1.1}
                fill={(row === 2 && col === 3) ? "var(--accent-ice)" : "var(--accent)"}
                fillOpacity={(row + col) % 3 === 0 ? 0.55 : 0.2}
              />
            ))
          )}
          {/* Retrieval links */}
          <path d="M98 78 L155 96 L209 96 L292 78" stroke="var(--accent)" strokeOpacity="0.65" strokeWidth="1.2" />
          <path d="M98 128 L173 118 L209 96 L292 126" stroke="var(--accent-lavender)" strokeOpacity="0.55" strokeWidth="1.1" strokeDasharray="3 3" />

          <rect x="22" y="56" width="76" height="44" rx="6" fill="var(--surface-strong)" stroke="var(--border-strong)" />
          <text x="60" y="75" textAnchor="middle" fill="var(--accent-ice)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">OCR</text>
          <text x="60" y="88" textAnchor="middle" fill="var(--fg-muted)" fontSize="6.8" fontFamily="var(--font-jetbrains-mono), monospace">DOC PARSING</text>

          <rect x="22" y="108" width="76" height="44" rx="6" fill="var(--surface-strong)" stroke="var(--accent-lavender)" strokeOpacity="0.55" />
          <text x="60" y="127" textAnchor="middle" fill="var(--accent-lavender)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">YOLOv8</text>
          <text x="60" y="140" textAnchor="middle" fill="var(--fg-muted)" fontSize="6.8" fontFamily="var(--font-jetbrains-mono), monospace">VISION TRACK</text>

          {/* FAISS badge */}
          <rect x="164" y="74" width="90" height="48" rx="8" fill="var(--surface-strong)" stroke="var(--accent)" strokeOpacity="0.8" />
          <text x="209" y="96" textAnchor="middle" fill="var(--fg)" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">FAISS</text>
          <text x="209" y="110" textAnchor="middle" fill="var(--fg-muted)" fontSize="6.5" fontFamily="var(--font-jetbrains-mono), monospace">SENTENCE EMBED</text>

          {/* Llama 3 RAG */}
          <rect x="292" y="56" width="104" height="90" rx="8" fill="var(--surface-strong)" stroke="var(--accent-ice)" strokeOpacity="0.7" />
          <text x="344" y="88" textAnchor="middle" fill="var(--accent-ice)" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">LLAMA 3</text>
          <text x="344" y="103" textAnchor="middle" fill="var(--fg-muted)" fontSize="7" fontFamily="var(--font-jetbrains-mono), monospace">RAG CONTEXT</text>
          <line x1="312" y1="115" x2="376" y2="115" stroke="var(--border-strong)" />
          <text x="344" y="130" textAnchor="middle" fill="var(--accent)" fontSize="6.5" fontFamily="var(--font-jetbrains-mono), monospace">GROUNDED OUTPUT</text>

          <text x="210" y="182" textAnchor="middle" fill="var(--fg-subtle)" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.6">
            PARSE · EMBED · RETRIEVE · AUGMENT
          </text>
        </svg>
      )}

      {type === "tactics" && (
        <svg viewBox="0 0 420 200" className="relative z-10 h-full w-full p-4">
          {/* Pitch / Tactical viewport */}
          <rect x="52" y="34" width="316" height="122" rx="8" fill="var(--surface)" stroke="var(--border-strong)" />
          <line x1="210" y1="34" x2="210" y2="156" stroke="var(--border)" strokeDasharray="4 3" />
          <circle cx="210" cy="95" r="24" fill="none" stroke="var(--border-strong)" />

          {/* Tracking bounding boxes & vectors */}
          <g>
            <rect x="108" y="66" width="24" height="24" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
            <circle cx="120" cy="78" r="3" fill="var(--accent-ice)" />
            <path d="M132 78 Q166 56 196 84" fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3" />
          </g>
          <g>
            <rect x="198" y="84" width="24" height="24" fill="none" stroke="var(--accent-lavender)" strokeWidth="1.2" />
            <circle cx="210" cy="96" r="3" fill="var(--accent-lavender)" />
            <path d="M222 96 L278 72" fill="none" stroke="var(--accent-lavender)" strokeWidth="1" strokeDasharray="3 3" />
          </g>
          <g>
            <rect x="278" y="60" width="26" height="26" fill="none" stroke="var(--status-ok)" strokeWidth="1.2" />
            <circle cx="291" cy="73" r="3" fill="var(--status-ok)" />
            <text x="291" y="54" textAnchor="middle" fill="var(--status-ok)" fontSize="6.5" fontFamily="var(--font-jetbrains-mono), monospace">TAG #04</text>
          </g>

          {/* Frame timeline scrubber */}
          <rect x="52" y="164" width="316" height="3" rx="1.5" fill="var(--border)" />
          <rect x="120" y="164" width="44" height="3" rx="1.5" fill="var(--accent)" />
          <rect x="210" y="164" width="58" height="3" rx="1.5" fill="var(--accent-lavender)" />
          <rect x="298" y="164" width="26" height="3" rx="1.5" fill="var(--status-ok)" />

          <text x="210" y="185" textAnchor="middle" fill="var(--fg-subtle)" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.6">
            FRAMES → DETECTION → TEMPORAL TAGS
          </text>
        </svg>
      )}

      {type === "flight" && (
        <svg viewBox="0 0 420 200" className="relative z-10 h-full w-full p-4">
          {/* Axes */}
          <line x1="48" y1="148" x2="378" y2="148" stroke="var(--border-strong)" />
          <line x1="48" y1="42" x2="48" y2="148" stroke="var(--border-strong)" />

          {/* Conceptual probability / regression curve */}
          <path
            d="M48 136 C95 134, 130 108, 172 96 C214 84, 248 118, 290 74 C324 42, 352 54, 376 46"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.6"
          />
          {/* Confidence ribbon */}
          <path
            d="M48 142 C95 140, 130 118, 172 108 C214 96, 248 130, 290 88 C324 58, 352 68, 376 60 L376 34 C352 40, 324 28, 290 60 C248 104, 214 72, 172 84 C130 96, 95 126, 48 128 Z"
            fill="var(--accent)"
            fillOpacity="0.09"
          />

          {/* Threshold line */}
          <line x1="48" y1="90" x2="378" y2="90" stroke="var(--accent-lavender)" strokeOpacity="0.5" strokeDasharray="4 4" />
          <text x="58" y="84" fill="var(--accent-lavender)" fontSize="6.5" fontFamily="var(--font-jetbrains-mono), monospace">
            CLASSIFICATION BOUNDARY
          </text>

          {/* Nodes */}
          {[
            [116, 118],
            [172, 96],
            [244, 102],
            [290, 74],
            [348, 52],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="3.5" fill="var(--accent-ice)" />
              <circle cx={cx} cy={cy} r="7.5" fill="none" stroke="var(--accent)" strokeOpacity="0.35" />
            </g>
          ))}

          {/* Legend chips */}
          <text x="374" y="138" textAnchor="end" fill="var(--fg-muted)" fontSize="6.5" fontFamily="var(--font-jetbrains-mono), monospace">
            CLASSIFICATION + REGRESSION TRACK
          </text>
          <text x="210" y="182" textAnchor="middle" fill="var(--fg-subtle)" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace" letterSpacing="1.6">
            CONCEPTUAL DELAY ANALYSIS · EDA → MODEL
          </text>
        </svg>
      )}
    </div>
  );
}
