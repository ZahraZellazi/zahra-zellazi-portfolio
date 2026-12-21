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
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";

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
          {/* Soft backdrop preserving awareness of the live 3D sculpture behind */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#040a18]/55 backdrop-blur-sm"
          />

          {/* Translucent architectural dossier drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-[660px] flex-col overflow-y-auto border-l border-white/15 bg-[#08152b]/90 p-6 text-[#eef4ff] shadow-2xl backdrop-blur-xl sm:p-10"
          >
            <div className="mb-8 flex items-center justify-between border-b border-white/12 pb-5">
              <span className="font-tech text-[10px] tracking-[0.2em] text-[#9ecaff] uppercase">
                {project
                  ? `CASE STUDY ${project.index} / ${project.year}`
                  : `MILESTONE · ${milestone?.period}`}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close detail sheet"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {project && (
              <div className="space-y-8 pb-8">
                <div>
                  <p className="font-tech text-[10px] tracking-[0.16em] text-[#b8b0f0] uppercase">
                    {project.category}
                  </p>
                  <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-white">
                    {project.title}
                  </h2>
                  <p className="font-editorial mt-1 text-xl italic text-[#bcd9ff]">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-[1.85] text-[#c2d4ed]">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/15 bg-white/8 px-3 py-1 font-tech text-[10px] text-[#dceaff]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ArchitectureDiagram type={project.diagramType} />

                {project.confidentialityNote && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-xs text-[#b5c9e6]">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c4bef7]" />
                    <span>{project.confidentialityNote}</span>
                  </div>
                )}

                <div className="space-y-6">
                  <section>
                    <h3 className="flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[#9ecaff] uppercase">
                      <AlertCircle className="h-3.5 w-3.5" />
                      01 · Context &amp; Problem
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.85] text-[#dceaff]">
                      {project.problem}
                    </p>
                  </section>

                  <section>
                    <h3 className="flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[#9ecaff] uppercase">
                      <Wrench className="h-3.5 w-3.5" />
                      02 · My Contribution
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {project.contribution.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs leading-[1.8] text-[#dceaff]">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7ab4ff]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[#9ecaff] uppercase">
                      <Layers className="h-3.5 w-3.5" />
                      03 · Technical Approach
                    </h3>
                    <p className="mt-2 text-xs leading-[1.8] text-[#b8cbe6]">
                      {project.architecture.overview}
                    </p>
                    <ol className="mt-3 space-y-2 border-l border-white/15 pl-4">
                      {project.architecture.layers.map((layer, idx) => (
                        <li key={layer.name} className="text-xs leading-[1.75]">
                          <span className="font-tech mr-2 text-[#9ecaff]">L{idx + 1}</span>
                          <strong className="text-white">{layer.name}:</strong>{" "}
                          <span className="text-[#c2d4ed]">{layer.detail}</span>
                        </li>
                      ))}
                    </ol>
                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {project.implementation.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs leading-[1.8] text-[#c2d4ed]">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9ecaff]/75" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[#c4bef7] uppercase">
                      <GitBranch className="h-3.5 w-3.5" />
                      04 · Important Engineering Decisions
                    </h3>
                    <div className="mt-3 space-y-3.5">
                      {project.technicalDecisions.map((d) => (
                        <div key={d.decision} className="rounded-xl border border-white/10 bg-white/5 p-4">
                          <h4 className="text-sm font-semibold text-white">{d.decision}</h4>
                          <p className="mt-1 text-xs leading-[1.8] text-[#b8cbe6]">{d.rationale}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[#79d2b0] uppercase">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      05 · Results &amp; Lessons Learned
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {project.outcomes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs leading-[1.8] text-[#dceaff]">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#79d2b0]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>
            )}

            {milestone && (
              <div className="space-y-7 pb-8">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-tech text-[10px] tracking-[0.16em] text-[#b8b0f0] uppercase">
                    <Briefcase className="h-3.5 w-3.5" />
                    {milestone.track}
                  </p>
                  <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-white">
                    {milestone.role}
                  </h2>
                  <p className="font-editorial mt-1 text-2xl italic text-[#bcd9ff]">
                    {milestone.organization}
                  </p>
                  <p className="mt-4 text-sm leading-[1.9] text-[#c2d4ed]">
                    {milestone.summary}
                  </p>
                </div>

                <div>
                  <h3 className="font-tech text-[10px] tracking-[0.18em] text-[#9ecaff] uppercase">
                    Focus Areas
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {milestone.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2.5 text-sm text-[#dceaff]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7ab4ff]" />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-tech text-[10px] tracking-[0.18em] text-[#9ecaff] uppercase">
                    Technologies &amp; Themes
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {milestone.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/15 bg-white/8 px-3 py-1 font-tech text-[10px] text-[#dceaff]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {milestone.relatedProjectIds.length > 0 && (
                  <div className="border-t border-white/12 pt-6">
                    <h3 className="font-tech text-[10px] tracking-[0.18em] text-[#9ecaff] uppercase">
                      Related Case Studies
                    </h3>
                    <div className="mt-3 space-y-2.5">
                      {PROJECTS.filter((p) =>
                        milestone.relatedProjectIds.includes(p.id)
                      ).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => onOpenProject(p.id)}
                          className="flex w-full items-center justify-between rounded-xl border border-white/15 bg-white/6 px-4 py-3 text-left transition-colors hover:border-[#9ecaff]"
                        >
                          <div>
                            <span className="font-tech text-[9px] text-[#9ecaff]">
                              CASE {p.index}
                            </span>
                            <p className="mt-0.5 text-sm font-semibold text-white">
                              {p.title}
                            </p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#9ecaff]" />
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
