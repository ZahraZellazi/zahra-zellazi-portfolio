"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Github, Lock, Target, Lightbulb, Cpu, CheckCircle2, AlertTriangle, Wrench } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";
import { TechBadge } from "@/components/ui/TechLogo";

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050d21]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 max-h-[90vh] w-full max-w-[880px] overflow-y-auto rounded-3xl bg-[#fbf9f5] p-6 text-slate-900 shadow-2xl sm:p-10"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="font-tech text-[12px] font-semibold tracking-[0.12em] text-blue-700 uppercase">
                  {project.emoji} {project.category}
                  {project.period ? ` · ${project.period}` : ""}
                </p>
                <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.35rem)] font-bold leading-tight text-slate-950">
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <ProjectArtwork type={project.visualType} />

              <p className="text-[17px] leading-[1.7] text-slate-700">
                {project.overview}
              </p>

              {project.confidentialityNote && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-[14px] text-amber-900">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{project.confidentialityNote}</span>
                </div>
              )}

              <div className="grid gap-4 md:grid-cols-2">
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="flex items-center gap-2 font-tech text-[12px] font-semibold text-blue-700 uppercase">
                    <AlertTriangle className="h-4 w-4" /> Problem Statement
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                    {project.problemStatement}
                  </p>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="flex items-center gap-2 font-tech text-[12px] font-semibold text-violet-700 uppercase">
                    <Target className="h-4 w-4" /> Objectives
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[15px] text-slate-700">
                    {project.objectives.map((o) => (
                      <li key={o} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="flex items-center gap-2 font-tech text-[12px] font-semibold text-orange-600 uppercase">
                    <Wrench className="h-4 w-4" /> My Contribution
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[15px] text-slate-700">
                    {project.contribution.map((c) => (
                      <li key={c} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="flex items-center gap-2 font-tech text-[12px] font-semibold text-emerald-700 uppercase">
                    <Cpu className="h-4 w-4" /> Architecture &amp; Methodology
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-700">
                    <strong>Architecture:</strong> {project.architecture}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-700">
                    <strong>Methodology:</strong> {project.methodology}
                  </p>
                </section>
              </div>

              <section className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="flex items-center gap-2 font-tech text-[12px] font-semibold text-slate-800 uppercase">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Results &amp; Evaluation
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                  {project.results}
                </p>
              </section>

              <div className="grid gap-4 md:grid-cols-2">
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-tech text-[12px] font-semibold text-rose-700 uppercase">
                    Key Challenges
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[14px] text-slate-700">
                    {project.challenges.map((ch) => (
                      <li key={ch}>• {ch}</li>
                    ))}
                  </ul>
                </section>
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="flex items-center gap-1.5 font-tech text-[12px] font-semibold text-indigo-700 uppercase">
                    <Lightbulb className="h-4 w-4" /> What I Learned
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[14px] text-slate-700">
                    {project.learned.map((l) => (
                      <li key={l}>• {l}</li>
                    ))}
                  </ul>
                </section>
              </div>

              <div>
                <h3 className="font-tech text-[12px] font-semibold text-slate-600 uppercase">
                  Models, Tools &amp; Technologies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[...new Set([...project.models, ...project.technologies])].map((t) => (
                    <TechBadge key={t} name={t} surface="light" />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-blue-700"
                  >
                    <Github className="h-4 w-4" /> View Repository
                  </a>
                ) : (
                  <span className="font-tech text-[12px] text-slate-500">
                    Public repository link not added yet.
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-slate-300 bg-white px-5 py-2 text-[14px] font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
