"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  GitBranch,
  Layers,
  Lock,
  Wrench,
  X,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";
import {
  JOURNEY,
  PROJECTS,
  type JourneyEntry,
  type ProjectCaseStudy,
} from "@/data/portfolio";
import { ProjectVisual } from "@/components/ui/VisualPreview";
import { TechBadge } from "@/components/ui/TechLogo";
import { CompanyBadge } from "@/components/ui/CompanyBadge";

interface DetailSheetsProps {
  selectedProjectId: string | null;
  selectedMilestoneId: string | null;
  onClose: () => void;
  onOpenProject: (projectId: string) => void;
}

export function DetailSheets({
  selectedProjectId,
  selectedMilestoneId,
  onClose,
  onOpenProject,
}: DetailSheetsProps) {
  const project: ProjectCaseStudy | undefined = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId)
    : undefined;

  const milestone: JourneyEntry | undefined =
    !project && selectedMilestoneId
      ? JOURNEY.find((m) => m.id === selectedMilestoneId)
      : undefined;

  const isOpen = Boolean(project || milestone);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-stretch justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={project ? project.title : milestone?.organization}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050c19]/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-[760px] flex-col overflow-y-auto border-l border-white/15 bg-[#0c192d]/95 p-7 text-[#eef4ff] shadow-2xl backdrop-blur-xl sm:p-12"
          >
            <div className="mb-8 flex items-center justify-between border-b border-white/14 pb-5">
              <span className="font-tech text-[12px] tracking-[0.16em] text-[#9ecaff] uppercase">
                {project
                  ? `CASE STUDY ${project.index} / ${project.year}`
                  : `EXPERIENCE · ${milestone?.period}`}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close detail sheet"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {project && (
              <div className="space-y-9 pb-10">
                <div>
                  <p className="font-tech text-[12px] tracking-[0.14em] text-[#c0b8f5] uppercase">
                    {project.category}
                  </p>
                  <h2 className="mt-2.5 text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                    {project.title}
                  </h2>
                  <p className="font-editorial mt-2 text-[22px] italic text-[#bcd9ff] sm:text-[24px]">
                    {project.subtitle}
                  </p>
                  <p className="mt-5 text-[18px] leading-[1.7] text-[#d4e2f5]">
                    {project.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <TechBadge key={tech} name={tech} size="sm" />
                    ))}
                  </div>
                </div>

                <ProjectVisual type={project.diagramType} />

                {project.confidentialityNote && (
                  <div className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/6 px-4 py-3.5 text-[14px] text-[#c4d5eb]">
                    <Lock className="mt-1 h-4 w-4 shrink-0 text-[#c4bef7]" />
                    <span>{project.confidentialityNote}</span>
                  </div>
                )}

                <div className="space-y-8">
                  <section>
                    <h3 className="flex items-center gap-2 font-tech text-[12px] tracking-[0.16em] text-[#9ecaff] uppercase">
                      <AlertCircle className="h-4 w-4" />
                      01 · Context &amp; Problem
                    </h3>
                    <p className="mt-3 text-[17px] leading-[1.75] text-[#e2edfc]">
                      {project.problem}
                    </p>
                  </section>

                  <section>
                    <h3 className="flex items-center gap-2 font-tech text-[12px] tracking-[0.16em] text-[#9ecaff] uppercase">
                      <Wrench className="h-4 w-4" />
                      02 · My Contribution
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {project.contribution.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[16px] leading-[1.7] text-[#e2edfc]"
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7ab4ff]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="flex items-center gap-2 font-tech text-[12px] tracking-[0.16em] text-[#9ecaff] uppercase">
                      <Layers className="h-4 w-4" />
                      03 · Technical Approach
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.75] text-[#c4d5eb]">
                      {project.architecture.overview}
                    </p>
                    <ol className="mt-4 space-y-2.5 border-l-2 border-white/18 pl-5">
                      {project.architecture.layers.map((layer, idx) => (
                        <li key={layer.name} className="text-[15px] leading-[1.65]">
                          <span className="font-tech mr-2 text-[13px] text-[#9ecaff]">
                            L{idx + 1}
                          </span>
                          <strong className="text-white">{layer.name}:</strong>{" "}
                          <span className="text-[#c8d8ed]">{layer.detail}</span>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section>
                    <h3 className="flex items-center gap-2 font-tech text-[12px] tracking-[0.16em] text-[#c4bef7] uppercase">
                      <GitBranch className="h-4 w-4" />
                      04 · Important Engineering Decisions
                    </h3>
                    <div className="mt-4 space-y-4">
                      {project.technicalDecisions.map((d) => (
                        <div
                          key={d.decision}
                          className="rounded-xl border border-white/12 bg-white/6 p-5"
                        >
                          <h4 className="text-[17px] font-semibold text-white">
                            {d.decision}
                          </h4>
                          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#c4d5eb]">
                            {d.rationale}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="flex items-center gap-2 font-tech text-[12px] tracking-[0.16em] text-[#79d2b0] uppercase">
                      <CheckCircle2 className="h-4 w-4" />
                      05 · Results &amp; Lessons Learned
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {project.outcomes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[16px] leading-[1.7] text-[#e2edfc]"
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#79d2b0]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>
            )}

            {milestone && (
              <div className="space-y-8 pb-10">
                <div className="flex items-start gap-4">
                  <CompanyBadge name={milestone.organization} />
                  <div>
                    <p className="inline-flex items-center gap-2 font-tech text-[12px] tracking-[0.14em] text-[#c0b8f5] uppercase">
                      <Briefcase className="h-4 w-4" />
                      {milestone.track}
                    </p>
                    <h2 className="mt-1.5 text-[clamp(2rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em] text-white">
                      {milestone.organization}
                    </h2>
                    <p className="font-editorial mt-0.5 text-[24px] italic text-[#bcd9ff]">
                      {milestone.role}
                    </p>
                  </div>
                </div>
                <p className="text-[18px] leading-[1.75] text-[#d4e2f5]">
                  {milestone.summary}
                </p>

                <div>
                  <h3 className="font-tech text-[12px] tracking-[0.16em] text-[#9ecaff] uppercase">
                    Focus Areas
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {milestone.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-3 text-[16px] leading-[1.7] text-[#e2edfc]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7ab4ff]" />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-tech text-[12px] tracking-[0.16em] text-[#9ecaff] uppercase">
                    Technologies &amp; Themes
                  </h3>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {milestone.technologies.map((tech) => (
                      <TechBadge key={tech} name={tech} size="sm" />
                    ))}
                  </div>
                </div>

                {milestone.relatedProjectIds.length > 0 && (
                  <div className="border-t border-white/14 pt-6">
                    <h3 className="font-tech text-[12px] tracking-[0.16em] text-[#9ecaff] uppercase">
                      Related Case Studies
                    </h3>
                    <div className="mt-3.5 space-y-3">
                      {PROJECTS.filter((p) =>
                        milestone.relatedProjectIds.includes(p.id)
                      ).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => onOpenProject(p.id)}
                          className="flex w-full items-center justify-between rounded-xl border border-white/18 bg-white/6 px-5 py-4 text-left transition-colors hover:border-[#9ecaff]"
                        >
                          <div>
                            <span className="font-tech text-[12px] text-[#9ecaff]">
                              CASE {p.index}
                            </span>
                            <p className="mt-0.5 text-[16px] font-semibold text-white">
                              {p.title}
                            </p>
                          </div>
                          <ArrowUpRight className="h-5 w-5 text-[#9ecaff]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
