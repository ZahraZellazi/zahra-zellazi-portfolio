"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Cpu, Database, BrainCircuit, CloudCog } from "lucide-react";
import { LAB_DOMAINS, PROJECTS, type LabDomainId } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface LabChapterProps {
  onSelectProject: (projectId: string) => void;
}

const DOMAIN_ICONS: Record<LabDomainId, React.ElementType> = {
  "ai-llms": BrainCircuit,
  "data-engineering": Database,
  "machine-learning": Cpu,
  "cloud-mlops": CloudCog,
};

const NODE_POSITIONS: Record<LabDomainId, { x: number; y: number }> = {
  "ai-llms": { x: 110, y: 92 },
  "data-engineering": { x: 310, y: 92 },
  "machine-learning": { x: 110, y: 214 },
  "cloud-mlops": { x: 310, y: 214 },
};

const LAB_EDGES: [LabDomainId, LabDomainId][] = [
  ["ai-llms", "data-engineering"],
  ["ai-llms", "machine-learning"],
  ["data-engineering", "cloud-mlops"],
  ["machine-learning", "cloud-mlops"],
  ["ai-llms", "cloud-mlops"],
  ["data-engineering", "machine-learning"],
];

export function LabChapter({ onSelectProject }: LabChapterProps) {
  const [activeId, setActiveId] = useState<LabDomainId>("ai-llms");
  const activeDomain =
    LAB_DOMAINS.find((d) => d.id === activeId) ?? LAB_DOMAINS[0];
  const relatedProjects = PROJECTS.filter((p) =>
    activeDomain.relatedProjectIds.includes(p.id)
  );

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="relative scroll-mt-20 border-b border-[var(--border)] bg-[var(--bg-elevated)]/40 py-24 sm:py-32"
    >
      <div className="editorial-wrap">
        <div className="mb-14 flex items-center justify-between border-b border-[var(--border)] pb-5">
          <p className="font-tech text-[10px] tracking-[0.22em] text-[var(--accent)] uppercase">
            CHAPTER 03 — THE ENGINEERING LAB
          </p>
          <span className="font-tech text-[10px] tracking-[0.18em] text-[var(--fg-subtle)]">
            INTERACTIVE SKILL MAP
          </span>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2
              id="lab-heading"
              className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--fg)]"
            >
              Connected across the{" "}
              <span className="font-editorial italic text-[1.08em] font-normal text-[var(--accent-lavender)]">
                stack.
              </span>
            </h2>
            <p className="mt-4 max-w-[540px] text-sm leading-[1.85] text-[var(--fg-muted)] sm:text-[15px]">
              Select any engineering domain below—or click a node on the skill topology—to reveal
              its core technologies, capabilities, and connected case studies.
            </p>
          </div>
        </div>

        {/* Domain Selector Tabs */}
        <div
          role="tablist"
          aria-label="Engineering Lab domains"
          className="mt-12 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
        >
          {LAB_DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id];
            const isSelected = domain.id === activeId;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                id={`lab-tab-${domain.id}`}
                aria-selected={isSelected}
                aria-controls={`lab-panel-${domain.id}`}
                onClick={() => setActiveId(domain.id)}
                className={cn(
                  "relative isolate flex items-center gap-3 overflow-hidden rounded-xl border px-4 py-4 text-left transition-colors",
                  isSelected
                    ? "border-[var(--accent)] text-[var(--fg)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg-soft)]"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="lab-domain-highlight"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute inset-0 -z-10 bg-[var(--accent-glow)]"
                  />
                )}
                <Icon
                  className={cn(
                    "relative z-10 h-4 w-4 shrink-0 transition-colors",
                    isSelected ? "text-[var(--accent-ice)]" : "text-[var(--fg-subtle)]"
                  )}
                />
                <div className="relative z-10 min-w-0">
                  <span className="block font-tech text-[9px] text-[var(--accent)]">
                    {domain.index}
                  </span>
                  <span className="block truncate text-xs font-semibold sm:text-[13px]">
                    {domain.shortTitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Split: Topology Map + Dynamic Inspector */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          {/* Interactive SVG Constellation Map */}
          <div className="glass-panel relative overflow-hidden rounded-2xl p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
              <span>SYSTEM TOPOLOGY</span>
              <span className="text-[var(--accent)]">4 DOMAINS</span>
            </div>

            <div className="relative aspect-[4/3] w-full">
              <svg
                viewBox="0 0 420 306"
                className="h-full w-full"
                role="img"
                aria-label="Interactive skill topology connecting four engineering domains"
              >
                {/* Connecting edges */}
                {LAB_EDGES.map(([a, b]) => {
                  const pa = NODE_POSITIONS[a];
                  const pb = NODE_POSITIONS[b];
                  const highlighted = a === activeId || b === activeId;
                  return (
                    <line
                      key={`${a}-${b}`}
                      x1={pa.x}
                      y1={pa.y}
                      x2={pb.x}
                      y2={pb.y}
                      stroke={highlighted ? "var(--accent)" : "var(--border-strong)"}
                      strokeOpacity={highlighted ? 0.72 : 0.45}
                      strokeWidth={highlighted ? 1.6 : 1}
                      strokeDasharray={highlighted ? "none" : "4 4"}
                    />
                  );
                })}

                {/* Central Synthesis Hub */}
                <circle
                  cx="210"
                  cy="153"
                  r="28"
                  fill="var(--surface-strong)"
                  stroke="var(--accent-lavender)"
                  strokeOpacity="0.6"
                />
                <circle
                  cx="210"
                  cy="153"
                  r="38"
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeDasharray="3 3"
                />
                <text
                  x="210"
                  y="150"
                  textAnchor="middle"
                  fill="var(--accent-ice)"
                  fontSize="7.5"
                  fontFamily="monospace"
                >
                  AI + DATA
                </text>
                <text
                  x="210"
                  y="162"
                  textAnchor="middle"
                  fill="var(--fg-muted)"
                  fontSize="6.5"
                  fontFamily="monospace"
                >
                  SYSTEMS
                </text>

                {/* Interactive Domain Nodes */}
                {LAB_DOMAINS.map((domain) => {
                  const pos = NODE_POSITIONS[domain.id];
                  const isActive = domain.id === activeId;
                  return (
                    <g
                      key={domain.id}
                      className="cursor-pointer"
                      onClick={() => setActiveId(domain.id)}
                    >
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isActive ? 42 : 34}
                        fill={isActive ? "var(--accent-glow)" : "transparent"}
                        stroke={isActive ? "var(--accent)" : "transparent"}
                        strokeOpacity="0.45"
                      />
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isActive ? 29 : 24}
                        fill="var(--surface-strong)"
                        stroke={isActive ? "var(--accent-ice)" : "var(--border-strong)"}
                        strokeWidth={isActive ? 1.8 : 1.1}
                      />
                      <text
                        x={pos.x}
                        y={pos.y - 4}
                        textAnchor="middle"
                        fill={isActive ? "var(--accent)" : "var(--fg-subtle)"}
                        fontSize="7.5"
                        fontFamily="monospace"
                      >
                        {domain.index}
                      </text>
                      <text
                        x={pos.x}
                        y={pos.y + 8}
                        textAnchor="middle"
                        fill={isActive ? "var(--fg)" : "var(--fg-soft)"}
                        fontSize="8"
                        fontWeight="600"
                      >
                        {domain.shortTitle}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="mt-2 font-tech text-[9px] tracking-[0.15em] text-[var(--fg-subtle)] uppercase">
              Every domain reinforces the others in production architectures.
            </p>
          </div>

          {/* Right: Active Domain Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDomain.id}
              id={`lab-panel-${activeDomain.id}`}
              role="tabpanel"
              aria-labelledby={`lab-tab-${activeDomain.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel-strong flex flex-col justify-between rounded-2xl p-7 sm:p-9"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-tech text-[10px] tracking-[0.2em] text-[var(--accent)] uppercase">
                    DOMAIN {activeDomain.index}
                  </span>
                  <span className="font-tech text-[9px] tracking-[0.16em] text-[var(--fg-subtle)] uppercase">
                    {activeDomain.technologies.length} TECHNOLOGIES · {relatedProjects.length}{" "}
                    {relatedProjects.length === 1 ? "PROJECT" : "PROJECTS"}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-medium tracking-[-0.025em] text-[var(--fg)] sm:text-3xl">
                  {activeDomain.title}
                </h3>
                <p className="font-editorial mt-1.5 text-xl italic text-[var(--accent-ice)]">
                  {activeDomain.tagline}
                </p>
                <p className="mt-4 max-w-[600px] text-sm leading-[1.85] text-[var(--fg-muted)]">
                  {activeDomain.description}
                </p>

                {/* Technologies */}
                <div className="mt-7">
                  <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                    Core Technologies
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeDomain.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/65 px-3 py-1 font-tech text-[10px] text-[var(--fg-soft)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Capabilities */}
                <div className="mt-7">
                  <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                    Key Capabilities
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {activeDomain.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--fg-soft)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-lavender)]"
                        />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Related Projects */}
              <div className="mt-8 border-t border-[var(--border)] pt-6">
                <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                  Applied In Selected Work
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {relatedProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-glow)]"
                    >
                      <span className="font-tech text-[9px] text-[var(--accent)]">
                        {project.index}
                      </span>
                      {project.title}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-ice)]" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
