"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Download,
  Globe,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { ABOUT_CONTENT, LANGUAGES, SITE_INFO } from "@/data/portfolio";
import { EXPERIENCES } from "@/data/experience";
import {
  ALL_PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { EDUCATION } from "@/data/education";
import { SKILL_GROUPS } from "@/data/skills";
import { CERTIFICATIONS } from "@/data/certifications";
import {
  CHAPTER_SPECS,
  getChapterAtProgress,
  type ChapterId,
} from "@/components/world/JourneyWorld3D";
import { BrandGlyph, TechBadge } from "@/components/ui/TechLogo";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { cn } from "@/lib/utils";

const JourneyWorld3D = dynamic(
  () => import("@/components/world/JourneyWorld3D").then((m) => m.JourneyWorld3D),
  { ssr: false }
);

export function ImmersivePortfolio() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState<ChapterId>("home");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [expIdx, setExpIdx] = useState(0);
  const [skillIdx, setSkillIdx] = useState(0);
  const [projectFilter, setProjectFilter] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Master continuous scroll-driven camera choreography (forward & backward)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    gsap.registerPlugin(ScrollTrigger);

    let lastId: ChapterId = "home";
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: reducedMotion ? false : 0.85,
      onUpdate: (self) => {
        const p = self.progress;
        scrollProgressRef.current = p;
        setProgress(p);
        const ch = getChapterAtProgress(p);
        if (ch.id !== lastId) {
          lastId = ch.id;
          setActiveChapter(ch.id);
        }
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  const jumpToChapter = useCallback(
    (id: ChapterId) => {
      const target = CHAPTER_SPECS.find((c) => c.id === id);
      if (!target) return;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      window.scrollTo({
        top: target.anchor * maxScroll,
        behavior: reducedMotion ? "auto" : "smooth",
      });
      setMobileOpen(false);
    },
    [reducedMotion]
  );

  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return ALL_PROJECTS;
    return ALL_PROJECTS.filter((p) => p.tags.includes(projectFilter));
  }, [projectFilter]);

  const activeExp = EXPERIENCES[expIdx] ?? EXPERIENCES[0];
  const activeSkillGroup = SKILL_GROUPS[skillIdx] ?? SKILL_GROUPS[0];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      {/* Persistent Continuous 3D World */}
      <JourneyWorld3D
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />

      {/* Persistent Navigation Header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="portfolio-wrap flex h-[74px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => jumpToChapter("home")}
            className="pointer-events-auto flex items-center gap-2.5 text-white"
            aria-label="Return to entrance"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8] via-[#7C3AED] to-[#F97316] text-sm font-bold text-white shadow-lg">
              {SITE_INFO.monogram}
            </span>
            <span className="hidden font-display text-[16px] font-bold tracking-tight sm:inline">
              {SITE_INFO.name}
            </span>
          </button>

          <nav
            aria-label="Journey chapters"
            className="pointer-events-auto hidden items-center gap-1 rounded-full border border-white/18 bg-[#0b1f4b]/75 p-1.5 backdrop-blur-xl lg:flex"
          >
            {CHAPTER_SPECS.map((ch) => {
              const active = ch.id === activeChapter;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpToChapter(ch.id)}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all",
                    active
                      ? "bg-white text-[#0b1f4b] shadow-sm"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {ch.label}
                </button>
              );
            })}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2">
            {SITE_INFO.cvAvailable ? (
              <a
                href={SITE_INFO.cvPath}
                download
                className="hidden items-center gap-1.5 rounded-full bg-[#A3E635] px-4 py-2 text-[13px] font-bold text-slate-950 sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" /> CV
              </a>
            ) : (
              <span
                title="Add /public/Zahra-Zellazi-CV.pdf to enable download"
                className="hidden cursor-not-allowed items-center gap-1.5 rounded-full border border-dashed border-white/30 bg-[#0b1f4b]/60 px-3.5 py-1.5 text-[12px] font-medium text-slate-200 backdrop-blur-md sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" /> CV pending
              </span>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle chapter menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0b1f4b]/75 text-white backdrop-blur-md lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Continuous scroll progress bar */}
        <div className="h-[3px] w-full bg-white/10" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] via-[#F97316] to-[#A3E635]"
            style={{ transform: `scaleX(${Math.max(0.01, Math.min(1, progress))})` }}
          />
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="pointer-events-auto border-b border-white/15 bg-[#0b1f4b]/96 px-6 py-4 backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {CHAPTER_SPECS.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(ch.id)}
                    className={cn(
                      "rounded-xl px-4 py-2.5 text-left text-[15px] font-medium",
                      ch.id === activeChapter
                        ? "bg-white text-[#0b1f4b]"
                        : "text-slate-100 hover:bg-white/10"
                    )}
                  >
                    <span className="font-tech mr-2 opacity-60">{ch.index}</span>
                    {ch.label}
                  </button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Right Spatial Progress Rail */}
      <aside
        aria-label="Chapter progress"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        {CHAPTER_SPECS.map((ch) => {
          const active = ch.id === activeChapter;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => jumpToChapter(ch.id)}
              title={`${ch.index} — ${ch.label}`}
              aria-label={`Jump to ${ch.label}`}
              className="group p-1"
            >
              <span
                className={cn(
                  "block rounded-full transition-all duration-300",
                  active
                    ? "h-7 w-1.5 bg-gradient-to-b from-[#38BDF8] to-[#A78BFA] shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                    : "h-2 w-2 bg-white/35 group-hover:bg-white"
                )}
              />
            </button>
          );
        })}
      </aside>

      {/* Chapter-Synced Editorial Stage (real readable HTML anchored to the live 3D camera journey) */}
      <div className="pointer-events-none fixed inset-0 z-20 flex items-center px-4 pb-6 pt-[86px] sm:px-8 sm:pb-8">
        <div className="mx-auto flex h-full w-full max-w-[1260px] flex-col justify-center">
          <AnimatePresence mode="wait">
            {/* 00 — HOME */}
            {activeChapter === "home" && (
              <motion.section
                key="ch-home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]"
              >
                <div className="pointer-events-auto">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#0b1f4b]/70 px-4 py-1.5 text-[13px] font-medium text-sky-100 backdrop-blur-md">
                    <span aria-hidden="true">👋</span>
                    {SITE_INFO.availability} · {SITE_INFO.location}
                  </div>
                  <h1 className="mt-5 text-[clamp(3rem,6.5vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white drop-shadow-sm">
                    {SITE_INFO.name}
                  </h1>
                  <p className="mt-2.5 text-[clamp(1.15rem,2.1vw,1.65rem)] font-semibold text-[#7dd3fc]">
                    {SITE_INFO.roleLine}
                  </p>
                  <p className="mt-5 max-w-[620px] text-[17px] leading-[1.68] text-slate-100 sm:text-[18px]">
                    {SITE_INFO.intro}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => jumpToChapter("projects")}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#A78BFA] px-6 py-3.5 text-[15px] font-bold text-slate-950 shadow-lg transition-transform hover:-translate-y-0.5"
                    >
                      Explore My Work 🚀
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToChapter("contact")}
                      className="rounded-full border border-white/30 bg-[#0b1f4b]/65 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-md hover:bg-white/15"
                    >
                      Contact
                    </button>
                    <a
                      href={SITE_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#0b1f4b]/70 backdrop-blur-md hover:border-sky-300"
                    >
                      <BrandGlyph name="linkedin" size={20} surface="dark" />
                    </a>
                    <a
                      href={SITE_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#0b1f4b]/70 backdrop-blur-md hover:border-sky-300"
                    >
                      <BrandGlyph name="github" size={20} surface="dark" />
                    </a>
                  </div>

                  <p className="mt-7 inline-flex items-center gap-2 font-tech text-[12px] tracking-[0.12em] text-sky-200 uppercase">
                    <ArrowDown className="h-4 w-4" /> Scroll to travel through the 3D world
                  </p>
                </div>

                <div className="pointer-events-auto mx-auto hidden w-full max-w-[340px] lg:block">
                  <div className="rounded-[2rem] bg-gradient-to-br from-[#38BDF8] via-[#7C3AED] to-[#F97316] p-1 shadow-2xl">
                    <div className="rounded-[1.8rem] bg-[#0b1f4b]/90 p-7 text-center backdrop-blur-xl">
                      <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-[#38BDF8] via-[#818CF8] to-[#FB7185] text-5xl font-bold text-white shadow-xl">
                        ZZ
                      </div>
                      <p className="mt-4 font-display text-xl font-bold text-white">
                        {SITE_INFO.name}
                      </p>
                      <p className="mt-1 text-[14px] text-[#bef264]">
                        ESPRIT · 18.5/20 Honours 🎓
                      </p>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {/* 01 — ABOUT */}
            {activeChapter === "about" && (
              <motion.section
                key="ch-about"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-auto max-h-[82vh] w-full max-w-[790px] overflow-y-auto rounded-3xl bg-[#fbf9f5]/95 p-7 text-slate-900 shadow-2xl backdrop-blur-md sm:p-10"
              >
                <p className="font-tech text-[13px] font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
                  01 · About Me
                </p>
                <h2 className="mt-2 text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-slate-950">
                  {ABOUT_CONTENT.lead}
                </h2>
                <div className="mt-5 space-y-4 text-[17px] leading-[1.7] text-slate-700">
                  {ABOUT_CONTENT.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {ABOUT_CONTENT.strengths.map((s) => (
                    <div
                      key={s.title}
                      className={cn(
                        "rounded-2xl border p-4",
                        s.accent === "cobalt"
                          ? "border-blue-200 bg-blue-50"
                          : s.accent === "violet"
                            ? "border-violet-200 bg-violet-50"
                            : "border-orange-200 bg-orange-50"
                      )}
                    >
                      <h3 className="text-[15px] font-bold text-slate-950">
                        <span aria-hidden="true" className="mr-1.5">{s.emoji}</span>
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-700">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* 02 — EXPERIENCE (all 4 internships, LBC Track 1 & 2 separated) */}
            {activeChapter === "experience" && (
              <motion.section
                key="ch-exp"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-auto flex max-h-[82vh] w-full flex-col overflow-hidden rounded-3xl bg-[#fbf9f5]/96 p-6 text-slate-900 shadow-2xl backdrop-blur-md sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <p className="font-tech text-[12px] font-semibold tracking-[0.14em] text-[#7C3AED] uppercase">
                      02 · Professional Experience
                    </p>
                    <h2 className="mt-1 text-[clamp(1.7rem,3vw,2.5rem)] font-bold text-slate-950">
                      {activeExp.company}{" "}
                      {activeExp.group && (
                        <span className="text-[16px] font-medium text-slate-500">
                          ({activeExp.group})
                        </span>
                      )}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {EXPERIENCES.map((exp, idx) => (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => setExpIdx(idx)}
                        className={cn(
                          "rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-all",
                          idx === expIdx
                            ? "border-[#0b1f4b] bg-[#0b1f4b] text-white"
                            : "border-slate-300 bg-white text-slate-700 hover:border-blue-500"
                        )}
                      >
                        {exp.company.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 overflow-y-auto pr-1">
                  <p className="font-tech text-[13px] font-semibold text-blue-700">
                    {activeExp.period} · {activeExp.role}
                  </p>
                  <p className="mt-2 text-[16px] leading-relaxed text-slate-700">
                    {activeExp.summary}
                  </p>

                  {activeExp.tracks ? (
                    <div className="mt-5 grid gap-4 lg:grid-cols-2">
                      {activeExp.tracks.map((track) => (
                        <div
                          key={track.id}
                          className="rounded-2xl border border-slate-200 bg-white p-5"
                        >
                          <span className="inline-block rounded-full bg-blue-100 px-3 py-0.5 font-tech text-[11px] font-semibold text-blue-800 uppercase">
                            {track.label}
                          </span>
                          <h3 className="mt-2 text-[19px] font-bold text-slate-950">
                            {track.title}
                          </h3>
                          <p className="mt-1.5 text-[14px] text-slate-700">
                            {track.purpose}
                          </p>
                          <ul className="mt-3 space-y-1.5 text-[14px] text-slate-700">
                            {track.responsibilities.map((r) => (
                              <li key={r}>• {r}</li>
                            ))}
                          </ul>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {track.technologies.map((tech) => (
                              <TechBadge key={tech} name={tech} surface="light" className="px-2.5 py-1 text-[12px]" />
                            ))}
                          </div>
                          {track.confidentialityNote && (
                            <p className="mt-3 flex items-start gap-1.5 text-[12px] text-slate-500">
                              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              {track.confidentialityNote}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-5 space-y-4">
                      {activeExp.responsibilities && (
                        <ul className="space-y-2 text-[15px] text-slate-700">
                          {activeExp.responsibilities.map((r) => (
                            <li key={r}>• {r}</li>
                          ))}
                        </ul>
                      )}
                      {activeExp.technologies && activeExp.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {activeExp.technologies.map((tech) => (
                            <TechBadge key={tech} name={tech} surface="light" />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.section>
            )}

            {/* 03 — ALL 11 PROJECTS ARCHIVE */}
            {activeChapter === "projects" && (
              <motion.section
                key="ch-projects"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-auto flex max-h-[82vh] w-full flex-col overflow-hidden rounded-3xl bg-[#fbf9f5]/96 p-6 text-slate-900 shadow-2xl backdrop-blur-md sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <p className="font-tech text-[12px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
                      03 · Project Gallery ({filteredProjects.length} / {ALL_PROJECTS.length})
                    </p>
                    <h2 className="mt-0.5 text-[clamp(1.6rem,2.8vw,2.3rem)] font-bold text-slate-950">
                      All Engineering &amp; Data Projects
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {PROJECT_FILTERS.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setProjectFilter(cat)}
                        className={cn(
                          "rounded-full border px-3 py-1 text-[12px] font-semibold transition-all",
                          projectFilter === cat
                            ? "border-[#0b1f4b] bg-[#0b1f4b] text-white"
                            : "border-slate-300 bg-white text-slate-700 hover:border-blue-500"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProjects.map((project) => (
                    <article
                      key={project.id}
                      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-400"
                    >
                      <ProjectArtwork type={project.visualType} compact />
                      <p className="mt-3 font-tech text-[11px] font-semibold text-blue-700 uppercase">
                        {project.emoji} {project.category}
                      </p>
                      <h3 className="mt-1 text-[18px] font-bold leading-snug text-slate-950">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 flex-1 text-[14px] text-slate-600">
                        {project.overview}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mt-3 inline-flex items-center justify-between rounded-full bg-slate-950 px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2563EB]"
                      >
                        Open case study <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </article>
                  ))}
                </div>
              </motion.section>
            )}

            {/* 04 — EDUCATION & CERTIFICATIONS */}
            {activeChapter === "education" && (
              <motion.section
                key="ch-edu"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-auto max-h-[82vh] w-full overflow-y-auto space-y-5"
              >
                <div className="rounded-3xl border border-white/20 bg-[#0b1f4b]/90 p-7 text-white shadow-2xl backdrop-blur-xl sm:p-10">
                  <p className="font-tech text-[13px] font-semibold tracking-[0.14em] text-[#a3e635] uppercase">
                    04 · Education
                  </p>
                  <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div>
                      <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-bold text-white">
                        {EDUCATION.institution} — {EDUCATION.period}
                      </h2>
                      <p className="mt-1 text-[16px] text-slate-300">{EDUCATION.fullName}</p>
                      <p className="mt-3 text-[20px] font-semibold text-sky-200">
                        {EDUCATION.degree}
                      </p>
                      <p className="mt-1 text-[16px] text-slate-200">{EDUCATION.specialization}</p>
                      <ul className="mt-4 space-y-1.5 text-[15px] text-slate-200">
                        {EDUCATION.highlights.map((h) => (
                          <li key={h} className="flex gap-2">
                            <GraduationCap className="mt-1 h-4 w-4 shrink-0 text-[#a3e635]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="shrink-0 rounded-2xl border border-[#a3e635]/45 bg-[#a3e635]/15 px-7 py-5 text-center">
                      <p className="font-tech text-[12px] text-[#d9f99d] uppercase">Final Grade</p>
                      <p className="mt-1 font-display text-4xl font-bold text-white">
                        {EDUCATION.grade}
                      </p>
                      <p className="text-[14px] font-semibold text-[#bef264]">{EDUCATION.honours}</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.id}
                      className="rounded-2xl border border-white/18 bg-[#0b1f4b]/88 p-5 text-white backdrop-blur-xl"
                    >
                      <div className="flex items-center justify-between">
                        <BrandGlyph name={cert.brandKey} size={24} surface="dark" />
                        <Award className="h-4 w-4 text-sky-300" />
                      </div>
                      <p className="mt-3 font-tech text-[11px] text-sky-300 uppercase">
                        {cert.issuer}
                        {cert.date ? ` · ${cert.date}` : ""}
                      </p>
                      <h3 className="mt-1 text-[15px] font-bold leading-snug">{cert.title}</h3>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* 05 — SKILLS & LANGUAGES */}
            {activeChapter === "skills" && (
              <motion.section
                key="ch-skills"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-auto max-h-[82vh] w-full overflow-y-auto rounded-3xl bg-[#fbf9f5]/96 p-6 text-slate-900 shadow-2xl backdrop-blur-md sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <p className="font-tech text-[12px] font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
                      05 · Technical Skills
                    </p>
                    <h2 className="mt-0.5 text-[clamp(1.7rem,3vw,2.4rem)] font-bold text-slate-950">
                      {activeSkillGroup.emoji} {activeSkillGroup.title}
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SKILL_GROUPS.map((g, i) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setSkillIdx(i)}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-[12px] font-semibold",
                          i === skillIdx
                            ? "border-[#0b1f4b] bg-[#0b1f4b] text-white"
                            : "border-slate-300 bg-white text-slate-700 hover:border-blue-500"
                        )}
                      >
                        {g.emoji} {g.title.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-[16px] text-slate-700">
                  {activeSkillGroup.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {activeSkillGroup.items.map((tech) => (
                    <TechBadge key={tech} name={tech} surface="light" />
                  ))}
                </div>

                <div className="mt-7 border-t border-slate-200 pt-5">
                  <p className="mb-3 flex items-center gap-2 font-tech text-[12px] font-semibold text-violet-700 uppercase">
                    <Globe className="h-4 w-4" /> Languages
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {LANGUAGES.map((l) => (
                      <div
                        key={l.name}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3"
                      >
                        <strong className="text-[15px] text-slate-950">{l.name}</strong>
                        <span className="rounded-full bg-slate-900 px-2.5 py-0.5 font-tech text-[11px] font-semibold text-white">
                          {l.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.section>
            )}

            {/* 06 — CONTACT */}
            {activeChapter === "contact" && (
              <motion.section
                key="ch-contact"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-auto max-h-[82vh] w-full overflow-y-auto rounded-3xl border border-white/20 bg-[#0b1f4b]/90 p-7 text-white shadow-2xl backdrop-blur-xl sm:p-11"
              >
                <p className="font-tech text-[13px] font-semibold tracking-[0.14em] text-[#a3e635] uppercase">
                  06 · Contact — End of the Journey
                </p>
                <h2 className="mt-2.5 text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold leading-[1.06] text-white">
                  Let&apos;s build something meaningful together.
                </h2>
                <p className="mt-3 max-w-[600px] text-[17px] text-slate-200">
                  Open to AI Engineering, Machine Learning, LLM Systems, and Data Engineering
                  opportunities.
                </p>

                <div className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 hover:border-sky-300"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-[#38BDF8]" />
                    <div className="min-w-0">
                      <p className="font-tech text-[11px] text-sky-200 uppercase">Email</p>
                      <p className="truncate text-[15px] font-semibold">{SITE_INFO.email}</p>
                    </div>
                  </a>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 hover:border-sky-300"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-[#A3E635]" />
                    <div>
                      <p className="font-tech text-[11px] text-lime-200 uppercase">Phone</p>
                      <p className="text-[15px] font-semibold">{SITE_INFO.phone}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4">
                    <MapPin className="h-5 w-5 shrink-0 text-[#FB923C]" />
                    <div>
                      <p className="font-tech text-[11px] text-orange-200 uppercase">Location</p>
                      <p className="text-[15px] font-semibold">{SITE_INFO.location}</p>
                    </div>
                  </div>
                  <a
                    href={SITE_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 p-4 hover:border-sky-300"
                  >
                    <div className="flex items-center gap-3">
                      <BrandGlyph name="linkedin" size={22} surface="dark" />
                      <span className="text-[15px] font-semibold">in/zellazi-zahra</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-sky-200" />
                  </a>
                  <a
                    href={SITE_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 p-4 hover:border-sky-300"
                  >
                    <div className="flex items-center gap-3">
                      <BrandGlyph name="github" size={22} surface="dark" />
                      <span className="text-[15px] font-semibold">@ZahraZellazi</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-300" />
                  </a>
                  <div
                    aria-disabled="true"
                    className="flex items-center gap-3 rounded-2xl border border-dashed border-white/30 bg-white/5 p-4"
                  >
                    <Download className="h-5 w-5 shrink-0 text-slate-400" />
                    <div>
                      <p className="font-tech text-[11px] text-slate-300 uppercase">CV PDF Pending</p>
                      <p className="text-[13px] text-slate-400">
                        Add /public/Zahra-Zellazi-CV.pdf
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/14 pt-5 font-tech text-[12px] text-slate-300">
                  <span>© {new Date().getFullYear()} {SITE_INFO.name}</span>
                  <button
                    type="button"
                    onClick={() => jumpToChapter("home")}
                    className="inline-flex items-center gap-1.5 text-white hover:text-[#38BDF8]"
                  >
                    Back to entrance <ArrowUp className="h-4 w-4" />
                  </button>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Continuous Scroll Track Driving the 3D Camera Journey Forward & Backward */}
      <div
        ref={trackRef}
        className="pointer-events-none relative z-10 w-full"
        style={{ height: "980vh" }}
      >
        {CHAPTER_SPECS.map((ch) => (
          <section
            key={ch.id}
            id={ch.id}
            aria-label={`Chapter ${ch.index}: ${ch.label}`}
            style={{ height: `${(ch.range[1] - ch.range[0]) * 980}vh` }}
            className="w-full"
          />
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
