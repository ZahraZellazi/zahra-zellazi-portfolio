"use client";

import React from "react";
import type { ProjectCaseStudy } from "@/data/portfolio";

/**
 * Rich, colorful, clearly illustrative visual representations for each project
 * showcase. Never pretends to be a real proprietary screenshot.
 */
export function ProjectVisual({
  type,
}: {
  type: ProjectCaseStudy["diagramType"];
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0b1730] via-[#0f2042] to-[#1a1842] p-4 shadow-xl">
      {/* Subtle decorative grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(125,211,252,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,211,252,0.14) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {type === "copilot" && (
        <svg viewBox="0 0 460 220" className="relative z-10 h-full w-full" aria-label="Illustrative semantic CV matching architecture">
          <defs>
            <linearGradient id="cp-g" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#2dd4bf" />
            </linearGradient>
          </defs>
          <text x="16" y="24" fill="#7dd3fc" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
            ILLUSTRATIVE PIPELINE · AZURE OPENAI
          </text>
          {/* Flow arrows */}
          <path d="M126 84 L164 84 M126 146 L164 128 M268 112 L308 112 M408 112 L434 112" stroke="url(#cp-g)" strokeWidth="2.2" />
          {/* Inputs */}
          <rect x="16" y="60" width="110" height="48" rx="10" fill="#112447" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="71" y="81" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="700">CV Document</text>
          <text x="71" y="96" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily="monospace">Unstructured PDF</text>

          <rect x="16" y="122" width="110" height="48" rx="10" fill="#112447" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="71" y="143" textAnchor="middle" fill="#ede9fe" fontSize="11" fontWeight="700">Mission Brief</text>
          <text x="71" y="158" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontFamily="monospace">Role Requirements</text>

          {/* GPT-4.1 Extraction */}
          <rect x="164" y="54" width="104" height="118" rx="12" fill="#162d57" stroke="#22d3ee" strokeWidth="1.8" />
          <text x="216" y="94" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">GPT-4.1</text>
          <text x="216" y="112" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">STRUCTURED</text>
          <text x="216" y="126" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">EXTRACTION</text>
          <rect x="180" y="138" width="72" height="20" rx="6" fill="#0ea5e9" fillOpacity="0.28" />
          <text x="216" y="152" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontFamily="monospace">SCHEMA LOCK</text>

          {/* Eval Harness */}
          <rect x="308" y="68" width="100" height="90" rx="12" fill="#1b2654" stroke="#818cf8" strokeWidth="1.6" />
          <text x="358" y="102" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">Semantic</text>
          <text x="358" y="118" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">Matcher</text>
          <text x="358" y="140" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="monospace">EVAL HARNESS</text>

          <circle cx="440" cy="112" r="8" fill="#34d399" />
          <text x="230" y="202" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            PARSE → EXTRACT → MATCH → EVALUATE DETERMINISM
          </text>
        </svg>
      )}

      {type === "lakehouse" && (
        <svg viewBox="0 0 460 220" className="relative z-10 h-full w-full" aria-label="Illustrative Azure Databricks medallion lakehouse">
          <text x="16" y="24" fill="#7dd3fc" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
            ILLUSTRATIVE ARCHITECTURE · MEDALLION LAKEHOUSE
          </text>
          {/* Sources */}
          <rect x="18" y="64" width="96" height="44" rx="10" fill="#132a4f" stroke="#58a6d6" strokeWidth="1.5" />
          <text x="66" y="90" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700">MySQL</text>
          <rect x="18" y="124" width="96" height="44" rx="10" fill="#132a4f" stroke="#47a248" strokeWidth="1.5" />
          <text x="66" y="150" textAnchor="middle" fill="#dcfce7" fontSize="12" fontWeight="700">MongoDB</text>
          <path d="M114 86 L156 112 M114 146 L156 124" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
          {/* Bronze / Silver / Gold */}
          <rect x="156" y="132" width="166" height="36" rx="8" fill="#7c2d12" fillOpacity="0.6" stroke="#fb923c" strokeWidth="1.5" />
          <text x="239" y="154" textAnchor="middle" fill="#ffedd5" fontSize="11" fontWeight="700">BRONZE · Raw Delta</text>
          <rect x="156" y="88" width="166" height="36" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="239" y="110" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="700">SILVER · PySpark</text>
          <rect x="156" y="44" width="166" height="36" rx="8" fill="#422006" fillOpacity="0.72" stroke="#facc15" strokeWidth="1.6" />
          <text x="239" y="66" textAnchor="middle" fill="#fef9c3" fontSize="11" fontWeight="700">GOLD · dbt Marts</text>
          {/* Outputs */}
          <path d="M322 62 L354 78 M322 106 L354 134" stroke="#22d3ee" strokeWidth="2" />
          <rect x="354" y="56" width="88" height="44" rx="10" fill="#172554" stroke="#60a5fa" strokeWidth="1.4" />
          <text x="398" y="82" textAnchor="middle" fill="#dbeafe" fontSize="11" fontWeight="700">BI &amp; SQL</text>
          <rect x="354" y="116" width="88" height="44" rx="10" fill="#2e1065" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="398" y="142" textAnchor="middle" fill="#ede9fe" fontSize="11" fontWeight="700">AI Ready</text>
          <text x="230" y="202" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            AZURE DATABRICKS · PYSPARK · DELTA LAKE · dbt
          </text>
        </svg>
      )}

      {type === "recruitment" && (
        <svg viewBox="0 0 460 220" className="relative z-10 h-full w-full" aria-label="Illustrative RAG and computer vision recruitment pipeline">
          <text x="16" y="24" fill="#c4b5fd" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
            ILLUSTRATIVE FLOW · MULTIMODAL RAG
          </text>
          <rect x="18" y="58" width="98" height="48" rx="10" fill="#132a4f" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="67" y="80" textAnchor="middle" fill="#e0f2fe" fontSize="11.5" fontWeight="700">OCR Parse</text>
          <text x="67" y="95" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="monospace">CV Text</text>

          <rect x="18" y="122" width="98" height="48" rx="10" fill="#2e1065" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="67" y="144" textAnchor="middle" fill="#ede9fe" fontSize="11.5" fontWeight="700">YOLOv8</text>
          <text x="67" y="159" textAnchor="middle" fill="#c4b5fd" fontSize="8.5" fontFamily="monospace">Vision Track</text>

          <path d="M116 82 L162 104 M116 146 L162 126" stroke="#a78bfa" strokeWidth="2" />

          <rect x="162" y="68" width="124" height="90" rx="12" fill="#162d57" stroke="#818cf8" strokeWidth="1.7" />
          <text x="224" y="106" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">FAISS Index</text>
          <text x="224" y="125" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontFamily="monospace">SENTENCE</text>
          <text x="224" y="138" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontFamily="monospace">TRANSFORMERS</text>

          <path d="M286 113 L326 113" stroke="#22d3ee" strokeWidth="2.2" />

          <rect x="326" y="64" width="116" height="98" rx="12" fill="#0f3459" stroke="#22d3ee" strokeWidth="1.8" />
          <text x="384" y="104" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="700">Llama 3</text>
          <text x="384" y="123" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">GROUNDED RAG</text>
          <text x="384" y="140" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontFamily="monospace">Q&amp;A + Support</text>

          <text x="230" y="202" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            OCR → EMBED → RETRIEVE → AUGMENT
          </text>
        </svg>
      )}

      {type === "tactics" && (
        <svg viewBox="0 0 460 220" className="relative z-10 h-full w-full" aria-label="Illustrative tactical video tagging viewport">
          <text x="16" y="24" fill="#6ee7b7" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
            ILLUSTRATIVE VIEW · AUTOMATED VIDEO TAGGING
          </text>
          <rect x="26" y="42" width="408" height="120" rx="10" fill="#0d2f3a" stroke="#2dd4bf" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="230" y1="42" x2="230" y2="162" stroke="#5eead4" strokeOpacity="0.3" strokeDasharray="4 4" />
          <circle cx="230" cy="102" r="28" fill="none" stroke="#5eead4" strokeOpacity="0.35" />
          <rect x="96" y="72" width="32" height="32" rx="4" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="112" cy="88" r="4" fill="#38bdf8" />
          <path d="M128 88 Q175 62 222 104" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 3" />
          <rect x="292" y="66" width="36" height="36" rx="4" fill="none" stroke="#34d399" strokeWidth="2" />
          <circle cx="310" cy="84" r="4" fill="#34d399" />
          <rect x="274" y="48" width="72" height="16" rx="4" fill="#10b981" />
          <text x="310" y="59" textAnchor="middle" fill="#022c22" fontSize="8.5" fontWeight="700">EVENT TAG</text>
          {/* Timeline scrubber */}
          <rect x="26" y="174" width="408" height="6" rx="3" fill="#1e293b" />
          <rect x="92" y="174" width="64" height="6" rx="3" fill="#38bdf8" />
          <rect x="196" y="174" width="76" height="6" rx="3" fill="#a78bfa" />
          <rect x="304" y="174" width="52" height="6" rx="3" fill="#34d399" />
          <text x="230" y="204" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            FRAME SAMPLING → DETECTION → TIMELINE TAGS
          </text>
        </svg>
      )}

      {type === "flight" && (
        <svg viewBox="0 0 460 220" className="relative z-10 h-full w-full" aria-label="Illustrative flight delay classification and regression curves">
          <text x="16" y="24" fill="#7dd3fc" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
            ILLUSTRATIVE MODELING · DELAY ANALYSIS
          </text>
          <line x1="42" y1="162" x2="424" y2="162" stroke="#475569" strokeWidth="1.4" />
          <line x1="42" y1="48" x2="42" y2="162" stroke="#475569" strokeWidth="1.4" />
          <path d="M42 150 C105 144, 150 112, 200 100 C252 88, 290 124, 340 78 C374 48, 400 62, 424 54 L424 162 L42 162 Z" fill="#38bdf8" fillOpacity="0.16" />
          <path d="M42 150 C105 144, 150 112, 200 100 C252 88, 290 124, 340 78 C374 48, 400 62, 424 54" fill="none" stroke="#38bdf8" strokeWidth="2.6" />
          <line x1="42" y1="100" x2="424" y2="100" stroke="#c4b5fd" strokeDasharray="5 4" strokeWidth="1.6" />
          <text x="54" y="92" fill="#ddd6fe" fontSize="9.5" fontFamily="monospace">DELAY RISK THRESHOLD</text>
          {[
            [118, 128],
            [200, 100],
            [276, 108],
            [340, 78],
            [400, 58],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2" />
          ))}
          <text x="230" y="202" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            EDA → PRE-FLIGHT FEATURES → CLASSIFY + REGRESS
          </text>
        </svg>
      )}
    </div>
  );
}
