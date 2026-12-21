"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  Layers,
  AlertCircle,
  GitBranch,
  Wrench,
  CheckCircle2,
  Lock,
} from "lucide-react";
import {
  LAB_DOMAINS,
  PROJECTS,
  type LabDomainId,
  type ProjectCaseStudy,
} from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { cn } from "@/lib/utils";

interface WorkChapterProps {
  expandedProjectId: string | null;
  onToggleProject: (projectId: string) => void;
}

export function WorkChapter({
  expandedProjectId,
  onToggleProject,
}: WorkChapterProps) {
  const [filter, setFilter] = useState<LabDomainId | "all">("all");

  const filteredProjects = useMemo(() => {
    if (filter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.domainIds.includes(filter));
  }, [filter]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative scroll-mt-20 border-b border-[var(--border)] py-24 sm:py-32"
    >
      <div className="editorial-wrap">
        <div className="mb-14 flex items-center justify-between border-b border-[var(--border)] pb-5">
          <p className="font-tech text-[10px] tracking-[0.22em] text-[var(--accent)] uppercase">
            CHAPTER 04 — SELECTED WORK
          </p>
          <span className="font-tech text-[10px] tracking-[0.18em] text-[var(--fg-subtle)]">
            {PROJECTS.length} CASE STUDIES
          </span>
        </div>

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <h2
              id="work-heading"
              className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--fg)]"
            >
              Systems designed to{" "}
              <span className="font-editorial italic text-[1.08em] font-normal text-[var(--accent-ice)]">
                endure.
              </span>
            </h2>
            <p className="mt-4 max-w-[560px] text-sm leading-[1.85] text-[var(--fg-muted)] sm:text-[15px]">
              Expand any case study to explore the problem framing, conceptual architecture,
              technical decisions, implementation approach, and honest outcomes—without invented
              metrics or confidential details.
            </p>
          </div>

          {/* Domain Filters */}
          <div
            role="group"
            aria-label="Filter projects by engineering domain"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setFilter("all")}
              aria-pressed={filter === "all"}
              className={cn(
                "rounded-full border px-3.5 py-1.5 font-tech text-[10px] tracking-[0.1em] uppercase transition-colors",
                filter === "all"
                  ? "border-[var(--accent)] bg-[var(--accent-glow)] text-[var(--fg)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              )}
            >
              All ({PROJECTS.length})
            </button>
            {LAB_DOMAINS.map((domain) => {
              const count = PROJECTS.filter((p) =>
                p.domainIds.includes(domain.id)
              ).length;
              if (count === 0) return null;
              const isActive = filter === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setFilter(domain.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 font-tech text-[10px] tracking-[0.1em] uppercase transition-colors",
                    isActive
                      ? "border-[var(--accent)] bg-[var(--accent-glow)] text-[var(--fg)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  )}
                >
                  {domain.shortTitle} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Study List */}
        <div className="mt-14 space-y-6">
          {filteredProjects.map((project) => (
            <CaseStudyCard
              key={project.id}
              project={project}
              isExpanded={expandedProjectId === project.id}
              onToggle={() => onToggleProject(project.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CaseStudyCardProps {
  project: ProjectCaseStudy;
  isExpanded: boolean;
  onToggle: () => void;
}

function CaseStudyCard({ project, isExpanded, onToggle }: CaseStudyCardProps) {
  return (
    <motion.article
      id={`project-${project.id}`}
      layout="position"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "scroll-mt-24 overflow-hidden rounded-2xl border transition-all duration-300",
        isExpanded
          ? "glass-panel-strong border-[var(--accent)]/60 shadow-[0_24px_64px_-32px_var(--accent-glow)]"
          : "glass-panel hover:border-[var(--border-strong)]"
      )}
    >
      {/* Top summary row */}
      <div className="grid gap-7 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
        <div>
          <div className="flex flex-wrap items-center gap-3 font-tech text-[10px] tracking-[0.16em] uppercase">
            <span className="text-[var(--accent)]">CASE {project.index}</span>
            <span className="text-[var(--border-strong)]">/</span>
            <span className="text-[var(--fg-muted)]">{project.category}</span>
            <span className="text-[var(--border-strong)]">/</span>
            <span className="text-[var(--fg-subtle)]">{project.year}</span>
          </div>

          <h3 className="mt-3.5 text-2xl font-medium tracking-[-0.03em] text-[var(--fg)] sm:text-[32px] sm:leading-[1.12]">
            {project.title}
          </h3>
          <p className="font-editorial mt-1.5 text-lg italic text-[var(--accent-ice)] sm:text-xl">
            {project.subtitle}
          </p>

          <p className="mt-4 max-w-[600px] text-sm leading-[1.85] text-[var(--fg-muted)]">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-1 font-tech text-[10px] text-[var(--fg-soft)]"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              aria-controls={`case-details-${project.id}`}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all",
                isExpanded
                  ? "border-[var(--accent)] bg-[var(--accent-glow)] text-[var(--accent-ice)]"
                  : "border-[var(--border-strong)] bg-[var(--surface-strong)] text-[var(--fg)] hover:border-[var(--accent)]"
              )}
            >
              {isExpanded ? (
                <>
                  Collapse architecture
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Inspect case study
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>

            {project.confidentialityNote && (
              <span className="inline-flex items-center gap-1.5 font-tech text-[9px] tracking-[0.12em] text-[var(--fg-subtle)]">
                <Lock className="h-3 w-3 shrink-0" />
                Public conceptual summary
              </span>
            )}
          </div>
        </div>

        {/* Visual schematic */}
        <div>
          <ArchitectureDiagram type={project.diagramType} />
        </div>
      </div>

      {/* Expandable engineering dossier */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={`case-details-${project.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--border)] bg-[var(--bg-deep)]/40 p-6 sm:p-8 lg:p-10">
              {project.confidentialityNote && (
                <div className="mb-8 flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs text-[var(--fg-muted)]">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-lavender)]" />
                  <span>{project.confidentialityNote}</span>
                </div>
              )}

              <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
                {/* 1. Context & Problem */}
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <div className="flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
                    <AlertCircle className="h-3.5 w-3.5" />
                    01 · Context &amp; Problem
                  </div>
                  <p className="mt-3.5 text-sm leading-[1.85] text-[var(--fg-soft)]">
                    {project.problem}
                  </p>
                  <div className="mt-5 border-t border-[var(--border)] pt-4">
                    <div className="flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
                      <Wrench className="h-3.5 w-3.5" />
                      02 · My Contribution
                    </div>
                    <ul className="mt-3 space-y-2">
                      {project.contribution.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-[1.8] text-[var(--fg-soft)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 2. Technical Approach */}
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <div className="flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
                    <Layers className="h-3.5 w-3.5" />
                    03 · Technical Approach
                  </div>
                  <p className="mt-3.5 text-sm leading-[1.8] text-[var(--fg-muted)]">
                    {project.architecture.overview}
                  </p>
                  <ol className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-4">
                    {project.architecture.layers.map((layer, idx) => (
                      <li key={layer.name} className="text-xs leading-relaxed">
                        <span className="font-tech mr-2 text-[10px] text-[var(--accent-ice)]">
                          L{idx + 1}
                        </span>
                        <strong className="font-semibold text-[var(--fg)]">
                          {layer.name}:
                        </strong>{" "}
                        <span className="text-[var(--fg-muted)]">{layer.detail}</span>
                      </li>
                    ))}
                  </ol>
                  <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                    {project.implementation.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-xs leading-[1.8] text-[var(--fg-soft)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Important Engineering Decisions */}
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <div className="flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[var(--accent-lavender)] uppercase">
                    <GitBranch className="h-3.5 w-3.5" />
                    04 · Important Engineering Decisions
                  </div>
                  <div className="mt-4 space-y-4">
                    {project.technicalDecisions.map((item) => (
                      <div key={item.decision}>
                        <h4 className="text-sm font-semibold text-[var(--fg)]">
                          {item.decision}
                        </h4>
                        <p className="mt-1 text-xs leading-[1.8] text-[var(--fg-muted)]">
                          {item.rationale}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Results & Lessons Learned */}
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <div className="flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[var(--status-ok)] uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    05 · Results &amp; Lessons Learned
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-xs leading-[1.8] text-[var(--fg-soft)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-ok)]"
                        />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
