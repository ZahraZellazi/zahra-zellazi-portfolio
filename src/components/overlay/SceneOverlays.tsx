"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  MinusCircle,
} from "lucide-react";
import {
  CERTIFICATIONS,
  CONTACT_LINKS,
  JOURNEY,
  LAB_DOMAINS,
  LANGUAGES,
  PROJECTS,
  SITE_CONFIG,
  type ContactLink,
  type LabDomainId,
} from "@/data/portfolio";
import type { WorldSceneId } from "@/components/world/sceneConfig";
import { cn } from "@/lib/utils";

const LINK_ICONS: Record<ContactLink["id"], React.ElementType> = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  cv: FileText,
};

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
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between px-6 pb-8 pt-[86px] sm:px-10 sm:pb-10">
      <AnimatePresence mode="wait">
        {/* 01 · ENTER — Minimal alabaster gallery masthead */}
        {activeSceneId === "enter" && (
          <motion.div
            key="overlay-enter"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col justify-between"
          >
            <div className="mx-auto mt-2 max-w-[780px] text-center">
              <p className="font-tech text-[10px] tracking-[0.26em] text-[#28477a] uppercase">
                01 / {SITE_CONFIG.name} — {SITE_CONFIG.role}
              </p>
              <h1 className="mt-4 text-[clamp(2.6rem,6vw,5.1rem)] font-medium leading-[1.02] tracking-[-0.045em] text-[#091833]">
                From data to{" "}
                <span className="font-editorial italic text-[1.1em] font-normal text-[#1e52a8]">
                  intelligence.
                </span>
                <br />
                From ideas to{" "}
                <span className="font-editorial italic text-[1.1em] font-normal text-[#4b429f]">
                  systems.
                </span>
              </h1>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <span className="font-tech text-[10px] tracking-[0.18em] text-[#354f78] uppercase">
                ESPRIT · 2021–2026 · 18.5/20 Excellent Honours
              </span>
              <button
                type="button"
                onClick={() => onJumpToScene("discover")}
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#0b1830]/18 bg-white/65 px-5 py-2.5 font-tech text-[10px] tracking-[0.18em] text-[#0b1830] uppercase backdrop-blur-md transition-colors hover:bg-white"
              >
                Scroll to enter the world
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* 02 · DISCOVER — Engineer introduction offset right, astrolabe left */}
        {activeSceneId === "discover" && (
          <motion.div
            key="overlay-discover"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full items-center justify-end"
          >
            <div className="pointer-events-auto max-w-[440px] rounded-2xl border border-white/15 bg-[#07152d]/48 p-6 backdrop-blur-md sm:p-8">
              <p className="font-tech text-[10px] tracking-[0.22em] text-[#9ecaff] uppercase">
                02 / Discover — The Engineer
              </p>
              <h2 className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl">
                Zahra Zellazi
              </h2>
              <p className="font-editorial mt-1 text-xl italic text-[#bcd9ff]">
                AI &amp; Data Engineer
              </p>
              <p className="mt-4 text-sm leading-[1.85] text-[#cddbf0]">
                National Engineering Degree in Information Technology, specialized in{" "}
                <strong className="font-semibold text-white">
                  Data Science &amp; Artificial Intelligence
                </strong>
                . ESPRIT, 2021–2026 — graduated with{" "}
                <span className="text-[#b8d9ff]">18.5/20, Excellent Honours</span>.
              </p>
              <p className="mt-3 text-xs leading-[1.8] text-[#9db4d6]">
                I build beyond isolated prototypes: unified lakehouse foundations, structured
                LLM workflows, and systems engineered for reliability and clarity.
              </p>
            </div>
          </motion.div>
        )}

        {/* 03 · JOURNEY — Floating milestone caption along bottom edge */}
        {activeSceneId === "journey" && (
          <motion.div
            key="overlay-journey"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col justify-between"
          >
            <div>
              <p className="font-tech text-[10px] tracking-[0.22em] text-[#9ecaff] uppercase">
                03 / Journey — Chronology Colonnade
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
                Four steps from{" "}
                <span className="font-editorial italic text-[#bcd9ff]">
                  foundation to AI systems.
                </span>
              </h2>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="pointer-events-auto max-w-[490px] rounded-2xl border border-white/15 bg-[#07152d]/58 p-5 backdrop-blur-md sm:p-6">
                <div className="flex items-center gap-2 font-tech text-[10px] tracking-[0.16em] text-[#9ecaff] uppercase">
                  <span>{activeMilestone.period}</span>
                  <span>·</span>
                  <span>{activeMilestone.track}</span>
                </div>
                <h3 className="mt-2 text-xl font-medium text-white">
                  {activeMilestone.role}{" "}
                  <span className="font-editorial italic text-[#bcd9ff]">
                    @ {activeMilestone.organization}
                  </span>
                </h3>
                <p className="mt-2 text-xs leading-[1.8] text-[#c2d4ed] sm:text-sm">
                  {activeMilestone.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectMilestone(activeMilestone.id)}
                  className="mt-4 inline-flex items-center gap-1.5 font-tech text-[10px] tracking-[0.15em] text-[#a8d1ff] uppercase transition-colors hover:text-white"
                >
                  Inspect monument details
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Minimal chronological switcher */}
              <div className="pointer-events-auto flex flex-wrap gap-2">
                {JOURNEY.map((entry, idx) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => onSelectMilestone(entry.id)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 font-tech text-[10px] tracking-[0.14em] uppercase backdrop-blur-md transition-all",
                      idx === activeMilestoneIdx
                        ? "border-[#9ecaff] bg-white/90 text-[#091833]"
                        : "border-white/20 bg-[#07152d]/45 text-[#b6ccf0] hover:border-white/45 hover:text-white"
                    )}
                  >
                    {entry.year} · {entry.organization.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* 04 · EXPLORE — Neural Constellation skill selector */}
        {activeSceneId === "explore" && (
          <motion.div
            key="overlay-explore"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col justify-between"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <p className="font-tech text-[10px] tracking-[0.22em] text-[#9ecaff] uppercase">
                  04 / Explore — Neural Constellation
                </p>
                <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
                  Interactive{" "}
                  <span className="font-editorial italic text-[#c4bef7]">
                    engineering domains.
                  </span>
                </h2>
              </div>
              <p className="font-tech text-[9px] tracking-[0.16em] text-[#a5bce0] uppercase">
                Click any 3D cluster or selector below
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="pointer-events-auto max-w-[520px] rounded-2xl border border-white/15 bg-[#07152d]/58 p-5 backdrop-blur-md sm:p-6">
                <p className="font-tech text-[10px] tracking-[0.16em] text-[#9ecaff] uppercase">
                  DOMAIN {activeDomain.index}
                </p>
                <h3 className="mt-1.5 text-xl font-medium text-white">
                  {activeDomain.title}
                </h3>
                <p className="mt-2 text-xs leading-[1.75] text-[#c2d4ed]">
                  {activeDomain.description}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {activeDomain.technologies.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 font-tech text-[9px] text-[#dceaff]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                  {PROJECTS.filter((p) =>
                    activeDomain.relatedProjectIds.includes(p.id)
                  ).map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onOpenProject(project.id)}
                      className="inline-flex items-center gap-1 font-tech text-[9px] tracking-[0.12em] text-[#a8d1ff] uppercase hover:text-white"
                    >
                      {project.index} {project.title}
                      <ArrowUpRight className="h-3 w-3" />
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
                        "rounded-full border px-3.5 py-1.5 font-tech text-[10px] tracking-[0.12em] uppercase backdrop-blur-md transition-all",
                        selected
                          ? "border-[#9ecaff] bg-white/90 text-[#091833]"
                          : "border-white/20 bg-[#07152d]/45 text-[#b6ccf0] hover:border-white/45 hover:text-white"
                      )}
                    >
                      {d.index} · {d.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* 05 · BUILD — Project Pavilions floating exhibition placard */}
        {activeSceneId === "build" && (
          <motion.div
            key="overlay-build"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col justify-between"
          >
            <div>
              <p className="font-tech text-[10px] tracking-[0.22em] text-[#9ecaff] uppercase">
                05 / Build — Selected Engineering Pavilions
              </p>
              <p className="mt-1 font-tech text-[9px] tracking-[0.15em] text-[#a5bce0] uppercase">
                Click any sculpture or open its full architectural dossier
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="pointer-events-auto max-w-[510px] rounded-2xl border border-white/15 bg-[#07152d]/62 p-6 backdrop-blur-md">
                <div className="flex items-center gap-2 font-tech text-[10px] tracking-[0.16em] text-[#9ecaff] uppercase">
                  <span>PAVILION {activeProject.index}</span>
                  <span>·</span>
                  <span>{activeProject.category}</span>
                </div>
                <h3 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-white">
                  {activeProject.title}
                </h3>
                <p className="font-editorial mt-1 text-lg italic text-[#bcd9ff]">
                  {activeProject.subtitle}
                </p>
                <p className="mt-3 text-xs leading-[1.8] text-[#c2d4ed] sm:text-sm">
                  {activeProject.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeProject.stack.slice(0, 6).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 font-tech text-[9px] text-[#dceaff]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject.id)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/92 px-5 py-2.5 text-xs font-semibold text-[#091833] transition-transform hover:-translate-y-0.5"
                >
                  Open architectural dossier
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="pointer-events-auto flex flex-wrap gap-2">
                {PROJECTS.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 font-tech text-[10px] tracking-[0.12em] uppercase backdrop-blur-md transition-all",
                      idx === activePavilionIdx
                        ? "border-[#9ecaff] bg-white/90 text-[#091833]"
                        : "border-white/20 bg-[#07152d]/45 text-[#b6ccf0] hover:border-white/45 hover:text-white"
                    )}
                  >
                    {project.index}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* 06 · CONNECT — Luminous Silver Horizon Sanctuary */}
        {activeSceneId === "connect" && (
          <motion.div
            key="overlay-connect"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col justify-between"
          >
            <div className="mx-auto mt-2 max-w-[740px] text-center">
              <p className="font-tech text-[10px] tracking-[0.24em] text-[#28477a] uppercase">
                06 / Connect — Horizon Sanctuary
              </p>
              <h2 className="mt-3 text-[clamp(2.3rem,5vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#091833]">
                Let&apos;s build what comes{" "}
                <span className="font-editorial italic text-[1.08em] font-normal text-[#1e52a8]">
                  next.
                </span>
              </h2>
            </div>

            <div className="pointer-events-auto mx-auto w-full max-w-[1060px] space-y-4">
              {/* Compact Certifications & Languages ribbon */}
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-[#0b1830]/12 bg-white/62 p-4 backdrop-blur-md">
                  <div className="mb-2 flex items-center gap-1.5 font-tech text-[9px] tracking-[0.16em] text-[#2b4d82] uppercase">
                    <Award className="h-3.5 w-3.5" />
                    Certifications
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CERTIFICATIONS.map((c) => (
                      <span
                        key={c.id}
                        className="rounded-full border border-[#0b1830]/12 bg-white/75 px-2.5 py-1 text-[10px] font-medium text-[#11254a]"
                      >
                        {c.issuer} · {c.domain}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#0b1830]/12 bg-white/62 p-4 backdrop-blur-md">
                  <div className="mb-2 flex items-center gap-1.5 font-tech text-[9px] tracking-[0.16em] text-[#2b4d82] uppercase">
                    <Globe className="h-3.5 w-3.5" />
                    Languages
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGES.map((l) => (
                      <span
                        key={l.name}
                        className="rounded-full border border-[#0b1830]/12 bg-white/75 px-3 py-1 text-[10px] font-medium text-[#11254a]"
                      >
                        {l.name} — <span className="text-[#4a6289]">{l.level}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Honest Contact Actions */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
                {CONTACT_LINKS.map((link) => {
                  const Icon = LINK_ICONS[link.id];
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
                        className="group flex items-center justify-between gap-2 rounded-xl border border-[#0b1830]/18 bg-[#0b1830] px-3.5 py-2.5 text-white transition-all hover:-translate-y-0.5 hover:bg-[#162d54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e52a8] sm:px-4 sm:py-3"
                      >
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 text-xs font-semibold sm:gap-2">
                            <Icon className="h-3.5 w-3.5 shrink-0 text-[#9ecaff]" />
                            <span className="truncate">{link.label}</span>
                          </p>
                          <p className="font-tech mt-0.5 truncate text-[9px] text-[#c2d4ed]">
                            {link.handle}
                          </p>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    );
                  }
                  return (
                    <div
                      key={link.id}
                      aria-disabled="true"
                      className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-[#0b1830]/22 bg-white/58 px-3.5 py-2.5 backdrop-blur-sm sm:px-4 sm:py-3"
                    >
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1b335c]">
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{link.label}</span>
                        </p>
                        <p className="font-tech mt-0.5 truncate text-[9px] text-[#4c648a]">
                          {link.handle}
                        </p>
                      </div>
                      <MinusCircle className="h-3.5 w-3.5 shrink-0 text-[#5b7499]" />
                    </div>
                  );
                })}
              </div>

              <p className="text-center font-tech text-[9px] tracking-[0.14em] text-[#465f85] uppercase">
                © {new Date().getFullYear()} {SITE_CONFIG.name} · {SITE_CONFIG.concept}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
