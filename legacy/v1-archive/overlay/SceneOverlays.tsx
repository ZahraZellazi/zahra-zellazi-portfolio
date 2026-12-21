"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  MinusCircle,
} from "lucide-react";
import {
  CERTIFICATIONS,
  CONTACT_LINKS,
  ENGINEER_PILLARS,
  JOURNEY,
  LAB_DOMAINS,
  LANGUAGES,
  PROJECTS,
  SITE_CONFIG,
  TECHNICAL_INTERESTS,
  type LabDomainId,
} from "@/data/portfolio";
import type { WorldSceneId } from "@/components/world/sceneConfig";
import { BrandIconOnly, TechBadge } from "@/components/ui/TechLogo";
import { CompanyBadge } from "@/components/ui/CompanyBadge";
import { ProjectVisual } from "@/components/ui/VisualPreview";
import { cn } from "@/lib/utils";

interface SceneOverlaysProps {
  activeSceneId: WorldSceneId;
  activeMilestoneIdx: number;
  activeDomainId: LabDomainId;
  activePavilionIdx: number;
  onJumpToScene: (sceneId: WorldSceneId) => void;
  onSelectMilestone: (id: string) => void;
  onSelectDomain: (id: LabDomainId) => void;
  onOpenProject: (id: string) => void;
}

const FEATURED_HERO_STACK = [
  "Python",
  "Azure OpenAI",
  "Azure Databricks",
  "PyTorch",
  "Docker",
];

export function SceneOverlays({
  activeSceneId,
  activeMilestoneIdx,
  activeDomainId,
  activePavilionIdx,
  onJumpToScene,
  onSelectMilestone,
  onSelectDomain,
  onOpenProject,
}: SceneOverlaysProps) {
  const activeMilestone = JOURNEY[activeMilestoneIdx] ?? JOURNEY[0];
  const activeDomain =
    LAB_DOMAINS.find((d) => d.id === activeDomainId) ?? LAB_DOMAINS[0];
  const activeProject = PROJECTS[activePavilionIdx] ?? PROJECTS[0];

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between px-5 pb-7 pt-[90px] sm:px-10 sm:pb-10">
      <AnimatePresence mode="wait">
        {/* 00 — HERO */}
        {activeSceneId === "enter" && (
          <motion.div
            key="scene-enter"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex h-full w-full max-w-[1280px] flex-col justify-between"
          >
            <div className="my-auto grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/35 bg-sky-500/15 px-4 py-1.5 text-[13px] font-medium text-sky-200 backdrop-blur-md">
                  <span aria-hidden="true">👋</span>
                  <span>Available for AI &amp; Data Engineering roles</span>
                </div>

                <h1 className="mt-6 text-[clamp(3.1rem,6.8vw,5.8rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white">
                  {SITE_CONFIG.name}
                </h1>
                <p className="mt-3 bg-gradient-to-r from-sky-300 via-cyan-200 to-violet-300 bg-clip-text text-[clamp(1.6rem,3.1vw,2.6rem)] font-semibold tracking-[-0.02em] text-transparent">
                  {SITE_CONFIG.role}
                </p>
                <p className="mt-5 max-w-[600px] text-[17px] leading-[1.7] text-slate-200 sm:text-[19px]">
                  Turning complex data into reliable intelligence. I design{" "}
                  <strong className="text-white">LLM workflows</strong>,{" "}
                  <strong className="text-white">modern Azure data lakehouses</strong>, and{" "}
                  <strong className="text-white">machine learning systems</strong> built for
                  real-world impact.
                </p>

                {/* Primary & Social Actions */}
                <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onJumpToScene("work")}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 px-6 py-3.5 text-[14px] font-bold text-slate-950 shadow-lg shadow-sky-500/25 transition-transform hover:-translate-y-0.5"
                  >
                    Explore Projects 🚀
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToScene("beyond")}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-[14px] font-semibold text-white backdrop-blur-md transition-colors hover:border-sky-300/60 hover:bg-white/15"
                  >
                    Contact
                  </button>
                  <a
                    href="https://github.com/ZahraZellazi"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile (opens in a new tab)"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-slate-900/75 text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-sky-400/60"
                  >
                    <BrandIconOnly name="github" size={20} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/zellazi-zahra/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile (opens in a new tab)"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-slate-900/75 text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-sky-400/60"
                  >
                    <BrandIconOnly name="linkedin" size={20} />
                  </a>
                </div>
              </div>

              {/* Right visual identity card (honest illustrative portrait substitute + core stack) */}
              <div className="hidden lg:block">
                <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#0d1c3d]/85 via-[#111c42]/80 to-[#1e1848]/85 p-7 shadow-2xl shadow-slate-950/60 backdrop-blur-xl">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 via-cyan-300 to-violet-500 text-2xl font-extrabold text-slate-950 shadow-lg shadow-sky-500/30">
                      ZZ
                    </div>
                    <div>
                      <p className="text-[18px] font-bold text-white">{SITE_CONFIG.name}</p>
                      <p className="text-[14px] text-sky-300">ESPRIT · 18.5/20 Honours 🎓</p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-sky-400/20 bg-sky-500/10 p-3.5">
                      <p className="font-tech text-[11px] text-sky-300 uppercase">Focus</p>
                      <p className="mt-1 text-[14px] font-semibold text-white">LLMs &amp; RAG</p>
                    </div>
                    <div className="rounded-xl border border-violet-400/20 bg-violet-500/10 p-3.5">
                      <p className="font-tech text-[11px] text-violet-300 uppercase">Data</p>
                      <p className="mt-1 text-[14px] font-semibold text-white">Azure Lakehouse</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {FEATURED_HERO_STACK.map((tech) => (
                      <TechBadge key={tech} name={tech} size="sm" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/12 pt-4">
              <span className="font-tech text-[12px] tracking-[0.08em] text-slate-300">
                Scroll smoothly to explore the 3D portfolio ✨
              </span>
              <button
                type="button"
                onClick={() => onJumpToScene("engineer")}
                className="pointer-events-auto inline-flex items-center gap-1.5 text-[13px] font-medium text-sky-300 hover:text-white"
              >
                About me
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* 01 — ABOUT */}
        {activeSceneId === "engineer" && (
          <motion.div
            key="scene-engineer"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45 }}
            className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-end"
          >
            <div className="pointer-events-auto w-full max-w-[740px] rounded-3xl border border-white/16 bg-[#08132b]/88 p-7 shadow-2xl shadow-slate-950/60 backdrop-blur-xl sm:p-10">
              <p className="font-tech text-[12px] tracking-[0.2em] text-cyan-300 uppercase">
                01 — About Me
              </p>
              <h2 className="mt-2.5 text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                Engineering intelligence that{" "}
                <span className="bg-gradient-to-r from-sky-300 to-violet-300 bg-clip-text text-transparent">
                  works in production.
                </span>
              </h2>
              <p className="mt-4 text-[17px] leading-[1.7] text-slate-200 sm:text-[18px]">
                I am <strong className="text-white">Zahra Zellazi</strong>, an AI &amp; Data
                Engineer passionate about bridging applied research and dependable software
                architecture — from unifying multi-source lakehouses to making LLM workflows
                structured, evaluable, and reliable.
              </p>

              {/* Education Banner with ESPRIT badge */}
              <div className="mt-6 flex items-start gap-4 rounded-2xl border border-sky-400/25 bg-gradient-to-r from-sky-500/12 to-violet-500/10 p-5">
                <CompanyBadge name="ESPRIT" />
                <div>
                  <p className="flex items-center gap-2 text-[16px] font-bold text-white">
                    <GraduationCap className="h-4 w-4 text-sky-300" />
                    {SITE_CONFIG.education.degree}
                  </p>
                  <p className="mt-1 text-[14px] text-slate-200">
                    {SITE_CONFIG.education.specialization} ·{" "}
                    <strong>ESPRIT</strong> ({SITE_CONFIG.education.years})
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-0.5 text-[13px] font-semibold text-emerald-300">
                    🎓 {SITE_CONFIG.education.grade} — {SITE_CONFIG.education.distinction}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {ENGINEER_PILLARS.map((p) => (
                  <div
                    key={p.index}
                    className="rounded-xl border border-white/12 bg-white/5 p-4"
                  >
                    <p className="font-tech text-[12px] text-sky-300">{p.index}</p>
                    <h3 className="mt-1 text-[15px] font-bold text-white">{p.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-slate-300">
                      {p.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* 02 — EXPERIENCE */}
        {activeSceneId === "journey" && (
          <motion.div
            key="scene-journey"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45 }}
            className="mx-auto flex h-full w-full max-w-[1280px] flex-col justify-between"
          >
            <div>
              <p className="font-tech text-[12px] tracking-[0.2em] text-cyan-300 uppercase">
                02 — Experience &amp; Internships
              </p>
              <h2 className="mt-2 text-[clamp(2.2rem,4.3vw,3.6rem)] font-bold tracking-[-0.03em] text-white">
                Where I&apos;ve built &amp;{" "}
                <span className="bg-gradient-to-r from-sky-300 to-violet-300 bg-clip-text text-transparent">
                  grown.
                </span>
              </h2>
            </div>

            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="pointer-events-auto max-w-[680px] rounded-3xl border border-white/16 bg-[#08132b]/88 p-7 shadow-2xl backdrop-blur-xl sm:p-8">
                <div className="flex items-start gap-4">
                  <CompanyBadge name={activeMilestone.organization} />
                  <div>
                    <p className="font-tech text-[12px] tracking-[0.12em] text-sky-300 uppercase">
                      {activeMilestone.period} · {activeMilestone.track}
                    </p>
                    <h3 className="mt-1 text-[clamp(1.6rem,2.8vw,2.3rem)] font-bold leading-tight text-white">
                      {activeMilestone.organization}
                    </h3>
                    <p className="text-[17px] font-medium text-cyan-200">
                      {activeMilestone.role}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[16px] leading-[1.7] text-slate-200 sm:text-[17px]">
                  {activeMilestone.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeMilestone.technologies.map((tech) => (
                    <TechBadge key={tech} name={tech} size="sm" />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectMilestone(activeMilestone.id)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-violet-400 px-5 py-2.5 text-[14px] font-bold text-slate-950 transition-transform hover:-translate-y-0.5"
                >
                  Full role details
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="pointer-events-auto flex flex-wrap gap-2">
                {JOURNEY.map((entry, idx) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => onSelectMilestone(entry.id)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-[13px] font-semibold transition-all",
                      idx === activeMilestoneIdx
                        ? "border-sky-300 bg-white text-slate-950 shadow-lg"
                        : "border-white/20 bg-slate-900/75 text-slate-200 hover:border-sky-300/60 hover:text-white"
                    )}
                  >
                    {entry.year} · {entry.organization.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* 03 — SKILLS WITH OFFICIAL LOGOS */}
        {activeSceneId === "lab" && (
          <motion.div
            key="scene-lab"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45 }}
            className="mx-auto flex h-full w-full max-w-[1280px] flex-col justify-between"
          >
            <div>
              <p className="font-tech text-[12px] tracking-[0.2em] text-violet-300 uppercase">
                03 — Technical Skills &amp; Stack
              </p>
              <h2 className="mt-2 text-[clamp(2.2rem,4.3vw,3.6rem)] font-bold tracking-[-0.03em] text-white">
                Tools I use to ship{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
                  real systems.
                </span>
              </h2>
            </div>

            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="pointer-events-auto max-w-[740px] rounded-3xl border border-white/16 bg-[#08132b]/88 p-7 shadow-2xl backdrop-blur-xl sm:p-8">
                <p className="font-tech text-[12px] tracking-[0.14em] text-cyan-300 uppercase">
                  Domain {activeDomain.index} / 04 · {activeDomain.tagline}
                </p>
                <h3 className="mt-2 text-[clamp(1.7rem,3vw,2.4rem)] font-bold text-white">
                  {activeDomain.title}
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.65] text-slate-200 sm:text-[17px]">
                  {activeDomain.description}
                </p>

                {/* Official colorful technology logos */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {activeDomain.technologies.map((tech) => (
                    <TechBadge key={tech} name={tech} size="md" />
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-4 border-t border-white/12 pt-4">
                  {PROJECTS.filter((p) =>
                    activeDomain.relatedProjectIds.includes(p.id)
                  ).map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onOpenProject(project.id)}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-sky-300 transition-colors hover:text-white"
                    >
                      {project.index} · {project.title}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pointer-events-auto flex flex-wrap gap-2">
                {LAB_DOMAINS.map((d) => {
                  const selected = d.id === activeDomainId;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => onSelectDomain(d.id)}
                      className={cn(
                        "rounded-full border px-4 py-2 text-[13px] font-semibold transition-all",
                        selected
                          ? "border-violet-300 bg-gradient-to-r from-cyan-300 to-violet-400 text-slate-950 shadow-lg"
                          : "border-white/20 bg-slate-900/75 text-slate-200 hover:border-cyan-300/60 hover:text-white"
                      )}
                    >
                      {d.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* 04 — SELECTED PROJECTS WITH RICH VISUAL MOCKUPS */}
        {activeSceneId === "work" && (
          <motion.div
            key="scene-work"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45 }}
            className="mx-auto flex h-full w-full max-w-[1280px] flex-col justify-between"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-tech text-[12px] tracking-[0.2em] text-cyan-300 uppercase">
                  04 — Selected Projects · {activeProject.index} / 05
                </p>
                <h2 className="mt-1.5 text-[clamp(2rem,3.8vw,3.1rem)] font-bold tracking-[-0.03em] text-white">
                  Featured engineering{" "}
                  <span className="bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">
                    work.
                  </span>
                </h2>
              </div>

              <div className="pointer-events-auto flex flex-wrap gap-2">
                {PROJECTS.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition-all",
                      idx === activePavilionIdx
                        ? "border-sky-300 bg-gradient-to-r from-sky-400 to-violet-400 text-slate-950 shadow-lg"
                        : "border-white/20 bg-slate-900/75 text-slate-200 hover:border-sky-300/60"
                    )}
                  >
                    {project.index}
                  </button>
                ))}
              </div>
            </div>

            <div className="pointer-events-auto grid items-center gap-6 rounded-3xl border border-white/16 bg-[#08132b]/90 p-6 shadow-2xl shadow-slate-950/60 backdrop-blur-xl sm:p-8 lg:grid-cols-[1.08fr_0.92fr]">
              <div>
                <p className="font-tech text-[12px] tracking-[0.12em] text-sky-300 uppercase">
                  {activeProject.category} · {activeProject.year}
                </p>
                <h3 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                  {activeProject.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-slate-200 sm:text-[17px]">
                  {activeProject.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <TechBadge key={tech} name={tech} size="sm" />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject.id)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 px-6 py-3 text-[14px] font-bold text-slate-950 shadow-lg shadow-sky-500/20 transition-transform hover:-translate-y-0.5"
                >
                  Open full case study
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="hidden sm:block">
                <ProjectVisual type={activeProject.diagramType} />
              </div>
            </div>
          </motion.div>
        )}

        {/* 05 — CERTIFICATIONS, LANGUAGES & CONTACT */}
        {activeSceneId === "beyond" && (
          <motion.div
            key="scene-beyond"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.5 }}
            className="mx-auto flex h-full w-full max-w-[1280px] flex-col justify-between overflow-y-auto"
          >
            <div>
              <p className="font-tech text-[12px] tracking-[0.2em] text-cyan-300 uppercase">
                05 — Certifications &amp; Contact
              </p>
              <h2 className="mt-2 text-[clamp(2.3rem,4.8vw,4.1rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                Let&apos;s build something{" "}
                <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-violet-300 bg-clip-text text-transparent">
                  remarkable.
                </span>
              </h2>
            </div>

            <div className="pointer-events-auto space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                {/* Certifications with real brand marks */}
                <div className="rounded-2xl border border-white/15 bg-[#08132b]/86 p-5 backdrop-blur-xl">
                  <p className="mb-3 flex items-center gap-2 text-[13px] font-bold text-cyan-300 uppercase">
                    <Award className="h-4 w-4" />
                    Certifications
                  </p>
                  <ul className="space-y-2.5 text-[14px] text-slate-100">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.id} className="flex items-center gap-2.5">
                        <BrandIconOnly
                          name={c.issuer === "NVIDIA" ? "nvidia" : "aws"}
                          size={18}
                        />
                        <span>
                          <strong>{c.issuer}</strong> — {c.domain}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Languages (no fake bars) */}
                <div className="rounded-2xl border border-white/15 bg-[#08132b]/86 p-5 backdrop-blur-xl">
                  <p className="mb-3 flex items-center gap-2 text-[13px] font-bold text-violet-300 uppercase">
                    <Globe className="h-4 w-4" />
                    Languages
                  </p>
                  <ul className="space-y-2 text-[14px] text-slate-100">
                    {LANGUAGES.map((l) => (
                      <li key={l.name} className="flex items-center justify-between gap-2">
                        <strong>{l.name}</strong>
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[12px] text-sky-200">
                          {l.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Interests */}
                <div className="rounded-2xl border border-white/15 bg-[#08132b]/86 p-5 backdrop-blur-xl">
                  <p className="mb-3 text-[13px] font-bold text-emerald-300 uppercase">
                    ✨ Interests
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {TECHNICAL_INTERESTS.slice(0, 5).map((interest) => (
                      <span
                        key={interest}
                        className="rounded-full border border-white/15 bg-white/8 px-2.5 py-1 text-[12px] text-slate-200"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Functional Contact Links */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {CONTACT_LINKS.map((link) => {
                  const Icon =
                    link.id === "email"
                      ? Mail
                      : link.id === "cv"
                        ? FileText
                        : null;
                  if (link.href) {
                    const ext = link.href.startsWith("http");
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        target={ext ? "_blank" : undefined}
                        rel={ext ? "noopener noreferrer" : undefined}
                        aria-label={
                          ext
                            ? `${link.label}: ${link.handle} (opens in a new tab)`
                            : `${link.label}: ${link.handle}`
                        }
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-sky-400/35 bg-gradient-to-br from-sky-500/20 via-indigo-500/20 to-violet-500/20 px-5 py-4 text-white shadow-lg backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-sky-300"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {Icon ? (
                            <Icon className="h-5 w-5 shrink-0 text-sky-300" />
                          ) : (
                            <BrandIconOnly name={link.id} size={22} />
                          )}
                          <div className="min-w-0">
                            <p className="text-[15px] font-bold">{link.label}</p>
                            <p className="truncate font-tech text-[12px] text-sky-200">
                              {link.handle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-200 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    );
                  }
                  return (
                    <div
                      key={link.id}
                      aria-disabled="true"
                      className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-white/22 bg-slate-900/60 px-5 py-4 backdrop-blur-md"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {Icon && <Icon className="h-5 w-5 shrink-0 text-slate-400" />}
                        <div className="min-w-0">
                          <p className="text-[15px] font-semibold text-slate-200">
                            {link.label}
                          </p>
                          <p className="truncate font-tech text-[12px] text-slate-400">
                            {link.handle}
                          </p>
                        </div>
                      </div>
                      <MinusCircle className="h-4 w-4 shrink-0 text-slate-400" />
                    </div>
                  );
                })}
              </div>

              <p className="font-tech text-[12px] tracking-[0.1em] text-slate-400">
                © {new Date().getFullYear()} {SITE_CONFIG.name} · Built with Next.js, Three.js &amp; GSAP
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
