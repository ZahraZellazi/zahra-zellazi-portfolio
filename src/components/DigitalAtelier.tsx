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
  ATELIER_CHAPTERS,
  getAtelierChapter,
  type AtelierChapterId,
} from "@/components/world/AtelierWorld3D";
import { BrandGlyph, TechBadge } from "@/components/ui/TechLogo";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { cn } from "@/lib/utils";

const AtelierWorld3D = dynamic(
  () => import("@/components/world/AtelierWorld3D").then((m) => m.AtelierWorld3D),
  { ssr: false }
);

export function DigitalAtelier() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [progress, setProgress] = useState(0);
  const [chapter, setChapter] = useState<AtelierChapterId>("entrance");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [expIdx, setExpIdx] = useState(0);
  const [stackIdx, setStackIdx] = useState(0);
  const [hoveredTechInfo, setHoveredTechInfo] = useState<string | null>(null);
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

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    gsap.registerPlugin(ScrollTrigger);

    let last: AtelierChapterId = "entrance";
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: reducedMotion ? false : 0.9,
      onUpdate: (self) => {
        const p = self.progress;
        scrollProgressRef.current = p;
        setProgress(p);
        const ch = getAtelierChapter(p);
        if (ch.id !== last) {
          last = ch.id;
          setChapter(ch.id);
        }
      },
    });
    return () => trigger.kill();
  }, [reducedMotion]);

  const jumpTo = useCallback(
    (id: AtelierChapterId) => {
      const target = ATELIER_CHAPTERS.find((c) => c.id === id);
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
  const activeStack = SKILL_GROUPS[stackIdx] ?? SKILL_GROUPS[0];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#060d1f] text-slate-100">
      {/* Persistent Handcrafted 3D Digital Atelier Workstation */}
      <AtelierWorld3D
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />

      {/* Subtle directional vignette ensuring razor-sharp text contrast while revealing the 3D studio */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_75%_40%,transparent_20%,rgba(6,13,31,0.58)_85%)]"
      />

      {/* Top Navigation */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-[76px] w-[min(1320px,92vw)] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => jumpTo("entrance")}
            className="pointer-events-auto flex items-center gap-3 text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#38BDF8] via-[#7C3AED] to-[#F97316] text-xs font-bold text-white shadow-lg">
              {SITE_INFO.monogram}
            </span>
            <span className="hidden font-display text-[15px] font-bold tracking-tight sm:inline">
              THE DIGITAL ATELIER
            </span>
          </button>

          <nav
            aria-label="Atelier chapters"
            className="pointer-events-auto hidden items-center gap-1 rounded-full border border-white/12 bg-[#070f23]/75 p-1.5 backdrop-blur-xl lg:flex"
          >
            {ATELIER_CHAPTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => jumpTo(c.id)}
                aria-current={c.id === chapter ? "step" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all",
                  c.id === chapter
                    ? "bg-gradient-to-r from-[#38BDF8] to-[#A78BFA] font-semibold text-slate-950"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                )}
              >
                {c.label}
              </button>
            ))}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2">
            {SITE_INFO.cvAvailable ? (
              <a
                href={SITE_INFO.cvPath}
                download
                className="hidden items-center gap-1.5 rounded-full bg-[#A3E635] px-4 py-2 text-[13px] font-bold text-slate-950 sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" /> View CV
              </a>
            ) : (
              <span
                title="Place your real PDF at /public/Zahra-Zellazi-CV.pdf"
                className="hidden cursor-not-allowed items-center gap-1.5 rounded-full border border-dashed border-white/25 bg-[#070f23]/70 px-3.5 py-1.5 text-[12px] text-slate-300 backdrop-blur-md sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" /> CV pending
              </span>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#070f23]/80 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Continuous Scroll Progress Line */}
        <div className="h-[2px] w-full bg-white/10" aria-hidden="true">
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
              className="pointer-events-auto border-b border-white/12 bg-[#070f23]/96 px-6 py-4 backdrop-blur-xl lg:hidden"
            >
              {ATELIER_CHAPTERS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => jumpTo(c.id)}
                  className={cn(
                    "block w-full rounded-xl px-4 py-2.5 text-left text-[15px] font-medium",
                    c.id === chapter ? "bg-white text-slate-950" : "text-slate-200 hover:bg-white/10"
                  )}
                >
                  <span className="font-tech mr-2 opacity-50">{c.index}</span>
                  {c.label}
                </button>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Chapter-Synced Dark Editorial Interface */}
      <div className="pointer-events-none fixed inset-0 z-20 flex items-center px-5 pb-6 pt-[86px] sm:px-10 sm:pb-8">
        <div className="mx-auto flex h-full w-full max-w-[1320px] flex-col justify-center">
          <AnimatePresence mode="wait">
            {/* 01 — THE ENTRANCE */}
            {chapter === "entrance" && (
              <motion.section
                key="at-entrance"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}
                className="max-w-[700px] pointer-events-auto"
              >
                <p className="font-tech text-[12px] tracking-[0.22em] text-[#7dd3fc] uppercase sm:text-[13px]">
                  01 / THE DIGITAL ATELIER · {SITE_INFO.location}
                </p>
                <h1 className="mt-4 text-[clamp(3.3rem,7.2vw,6rem)] font-bold leading-[0.94] tracking-[-0.045em] text-white">
                  ZAHRA
                  <br />
                  <span className="bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#FB923C] bg-clip-text text-transparent">
                    ZELLAZI
                  </span>
                </h1>
                <p className="mt-4 text-[clamp(1.25rem,2.3vw,1.8rem)] font-semibold text-white">
                  AI &amp; Data Engineer
                </p>
                <p className="mt-4 max-w-[560px] text-[17px] leading-[1.68] text-slate-200 sm:text-[19px]">
                  Designing reliable LLM workflows, Azure data lakehouses, computer vision
                  pipelines, and predictive ML systems — grounded in clear engineering craft.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => jumpTo("projects")}
                    className="rounded-full bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#A78BFA] px-7 py-3.5 text-[15px] font-bold text-slate-950 shadow-lg shadow-sky-500/20 transition-transform hover:-translate-y-0.5"
                  >
                    Explore Work
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpTo("education")}
                    className="rounded-full border border-white/25 bg-[#070f23]/65 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-md hover:border-sky-300"
                  >
                    ESPRIT · 18.5/20
                  </button>
                  <a
                    href={SITE_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#070f23]/75 hover:border-sky-300"
                  >
                    <BrandGlyph name="linkedin" size={19} surface="dark" />
                  </a>
                  <a
                    href={SITE_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#070f23]/75 hover:border-sky-300"
                  >
                    <BrandGlyph name="github" size={19} surface="dark" />
                  </a>
                </div>

                <p className="mt-9 inline-flex items-center gap-2 font-tech text-[12px] tracking-[0.16em] text-slate-300 uppercase">
                  <ArrowDown className="h-4 w-4 text-[#38BDF8]" />
                  Scroll to orbit the workstation
                </p>
              </motion.section>
            )}

            {/* 02 — THE MIND BEHIND THE SYSTEMS */}
            {chapter === "about" && (
              <motion.section
                key="at-about"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-auto max-h-[82vh] w-full max-w-[680px] overflow-y-auto rounded-2xl border border-white/12 bg-[#070f23]/82 p-7 backdrop-blur-xl sm:p-10"
              >
                <p className="font-tech text-[12px] tracking-[0.18em] text-[#fb923c] uppercase">
                  02 / The Mind Behind the Systems
                </p>
                <h2 className="mt-3 text-[clamp(2rem,3.8vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                  {ABOUT_CONTENT.lead}
                </h2>
                <div className="mt-5 space-y-4 text-[17px] leading-[1.7] text-slate-200">
                  {ABOUT_CONTENT.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {ABOUT_CONTENT.strengths.map((s) => (
                    <div
                      key={s.title}
                      className="rounded-xl border border-white/12 bg-white/5 p-4"
                    >
                      <h3 className="text-[15px] font-bold text-white">
                        <span aria-hidden="true" className="mr-1.5">{s.emoji}</span>
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* 03 — PROFESSIONAL JOURNEY */}
            {chapter === "journey" && (
              <motion.section
                key="at-journey"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-auto flex max-h-[82vh] w-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#070f23]/84 p-6 backdrop-blur-xl sm:p-9"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-4">
                  <div>
                    <p className="font-tech text-[12px] tracking-[0.18em] text-[#a78bfa] uppercase">
                      03 / Professional Journey
                    </p>
                    <h2 className="mt-1 text-[clamp(1.75rem,3vw,2.6rem)] font-bold text-white">
                      {activeExp.company}{" "}
                      {activeExp.group && (
                        <span className="text-[16px] font-normal text-slate-400">
                          / {activeExp.group}
                        </span>
                      )}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {EXPERIENCES.map((e, i) => (
                      <button
                        key={e.id}
                        type="button"
                        onClick={() => setExpIdx(i)}
                        className={cn(
                          "rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-all",
                          i === expIdx
                            ? "border-[#38BDF8] bg-[#38BDF8] text-slate-950"
                            : "border-white/18 bg-white/5 text-slate-200 hover:border-white/40"
                        )}
                      >
                        {e.company.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 overflow-y-auto pr-1">
                  <p className="font-tech text-[13px] text-[#7dd3fc]">
                    {activeExp.period} · {activeExp.role}
                  </p>
                  <p className="mt-2 text-[16px] leading-relaxed text-slate-200">
                    {activeExp.summary}
                  </p>

                  {activeExp.tracks ? (
                    <div className="mt-5 grid gap-4 lg:grid-cols-2">
                      {activeExp.tracks.map((tr) => (
                        <div
                          key={tr.id}
                          className="rounded-xl border border-white/12 bg-white/5 p-5"
                        >
                          <span className="font-tech text-[11px] font-semibold tracking-[0.12em] text-[#a3e635] uppercase">
                            {tr.label}
                          </span>
                          <h3 className="mt-1.5 text-[20px] font-bold text-white">
                            {tr.title}
                          </h3>
                          <p className="mt-1.5 text-[14px] text-slate-300">{tr.purpose}</p>
                          <ul className="mt-3 space-y-1.5 text-[14px] text-slate-200">
                            {tr.responsibilities.map((r) => (
                              <li key={r}>• {r}</li>
                            ))}
                          </ul>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {tr.technologies.map((t) => (
                              <TechBadge key={t} name={t} surface="dark" className="px-2.5 py-1 text-[12px]" />
                            ))}
                          </div>
                          {tr.confidentialityNote && (
                            <p className="mt-3 flex items-start gap-1.5 text-[12px] text-slate-400">
                              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              {tr.confidentialityNote}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-5 space-y-4">
                      {activeExp.responsibilities && (
                        <ul className="space-y-2 text-[15px] text-slate-200">
                          {activeExp.responsibilities.map((r) => (
                            <li key={r}>• {r}</li>
                          ))}
                        </ul>
                      )}
                      {activeExp.technologies && activeExp.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {activeExp.technologies.map((t) => (
                            <TechBadge key={t} name={t} surface="dark" />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.section>
            )}

            {/* 04 — PROJECT LAB */}
            {chapter === "projects" && (
              <motion.section
                key="at-projects"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-auto flex max-h-[82vh] w-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#070f23]/84 p-6 backdrop-blur-xl sm:p-8"
              >
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/12 pb-4">
                  <div>
                    <p className="font-tech text-[12px] tracking-[0.18em] text-[#fb923c] uppercase">
                      04 / Project Lab · {filteredProjects.length} of {ALL_PROJECTS.length}
                    </p>
                    <h2 className="mt-1 text-[clamp(1.65rem,3vw,2.4rem)] font-bold text-white">
                      Selected Engineering Archive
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
                            ? "border-[#38BDF8] bg-[#38BDF8] text-slate-950"
                            : "border-white/18 bg-white/5 text-slate-200 hover:border-white/40"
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
                      className="flex flex-col rounded-xl border border-white/12 bg-white/5 p-3.5 transition-all hover:-translate-y-0.5 hover:border-[#38BDF8]/50"
                    >
                      <ProjectArtwork type={project.visualType} compact />
                      <p className="mt-3 font-tech text-[11px] text-[#7dd3fc] uppercase">
                        {project.emoji} {project.category}
                      </p>
                      <h3 className="mt-1 text-[18px] font-bold leading-snug text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 flex-1 text-[14px] text-slate-300">
                        {project.overview}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mt-3 inline-flex items-center justify-between rounded-full bg-white px-4 py-2 text-[13px] font-bold text-slate-950 hover:bg-[#38BDF8]"
                      >
                        Inspect case study <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </article>
                  ))}
                </div>
              </motion.section>
            )}

            {/* 05 — THE TECHNOLOGY STACK (with hover descriptions!) */}
            {chapter === "stack" && (
              <motion.section
                key="at-stack"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-auto max-h-[82vh] w-full overflow-y-auto rounded-2xl border border-white/12 bg-[#070f23]/84 p-6 backdrop-blur-xl sm:p-9"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-4">
                  <div>
                    <p className="font-tech text-[12px] tracking-[0.18em] text-[#22d3ee] uppercase">
                      05 / The Technology Stack
                    </p>
                    <h2 className="mt-1 text-[clamp(1.7rem,3vw,2.5rem)] font-bold text-white">
                      {activeStack.emoji} {activeStack.title}
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SKILL_GROUPS.map((g, i) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => {
                          setStackIdx(i);
                          setHoveredTechInfo(null);
                        }}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-all",
                          i === stackIdx
                            ? "border-[#a78bfa] bg-gradient-to-r from-[#38BDF8] to-[#A78BFA] text-slate-950"
                            : "border-white/18 bg-white/5 text-slate-200 hover:border-white/40"
                        )}
                      >
                        {g.emoji} {g.title.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-[16px] text-slate-200">{activeStack.description}</p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {activeStack.items.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onMouseEnter={() => setHoveredTechInfo(`${item.name}: ${item.info}`)}
                      onFocus={() => setHoveredTechInfo(`${item.name}: ${item.info}`)}
                      onClick={() => setHoveredTechInfo(`${item.name}: ${item.info}`)}
                      className="text-left"
                    >
                      <TechBadge name={item.name} surface="dark" />
                    </button>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border border-sky-400/25 bg-sky-500/10 px-4 py-3 text-[14px] text-sky-100">
                  {hoveredTechInfo ??
                    "Hover or focus any technology above to see how I use it in practice."}
                </div>

                <div className="mt-6 border-t border-white/12 pt-5">
                  <p className="mb-3 flex items-center gap-2 font-tech text-[12px] text-[#a78bfa] uppercase">
                    <Globe className="h-4 w-4" /> Languages
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {LANGUAGES.map((l) => (
                      <div
                        key={l.name}
                        className="flex items-center justify-between rounded-xl border border-white/12 bg-white/5 px-4 py-3"
                      >
                        <strong className="text-[15px] text-white">{l.name}</strong>
                        <span className="font-tech text-[12px] text-[#a3e635]">{l.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.section>
            )}

            {/* 06 — EDUCATION & CERTIFICATIONS */}
            {chapter === "education" && (
              <motion.section
                key="at-edu"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-auto max-h-[82vh] w-full overflow-y-auto space-y-4"
              >
                <div className="rounded-2xl border border-white/14 bg-[#070f23]/84 p-7 backdrop-blur-xl sm:p-10">
                  <p className="font-tech text-[12px] tracking-[0.18em] text-[#a3e635] uppercase">
                    06 / Education &amp; Honours
                  </p>
                  <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div>
                      <h2 className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold text-white">
                        {EDUCATION.institution} · {EDUCATION.period}
                      </h2>
                      <p className="mt-1 text-[16px] text-slate-300">{EDUCATION.fullName}</p>
                      <p className="mt-3 text-[19px] font-semibold text-[#7dd3fc]">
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
                    <div className="shrink-0 rounded-2xl border border-[#a3e635]/40 bg-[#a3e635]/12 px-8 py-6 text-center">
                      <p className="font-tech text-[12px] text-[#d9f99d] uppercase">Final Grade</p>
                      <p className="mt-1 font-display text-4xl font-bold text-white">
                        {EDUCATION.grade}
                      </p>
                      <p className="text-[14px] font-semibold text-[#bef264]">
                        {EDUCATION.honours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {CERTIFICATIONS.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl border border-white/12 bg-[#070f23]/84 p-5 backdrop-blur-xl"
                    >
                      <div className="flex items-center justify-between">
                        <BrandGlyph name={c.brandKey} size={24} surface="dark" />
                        <Award className="h-4 w-4 text-sky-300" />
                      </div>
                      <p className="mt-3 font-tech text-[11px] text-[#7dd3fc] uppercase">
                        {c.issuer}
                        {c.date ? ` · ${c.date}` : ""}
                      </p>
                      <h3 className="mt-1 text-[15px] font-bold leading-snug text-white">
                        {c.title}
                      </h3>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* 07 — CONTACT */}
            {chapter === "contact" && (
              <motion.section
                key="at-contact"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-auto max-h-[82vh] w-full overflow-y-auto rounded-2xl border border-white/14 bg-[#070f23]/84 p-7 backdrop-blur-xl sm:p-11"
              >
                <p className="font-tech text-[12px] tracking-[0.18em] text-[#a3e635] uppercase">
                  07 / Contact
                </p>
                <h2 className="mt-2.5 text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[1.06] text-white">
                  Let&apos;s build something meaningful.
                </h2>
                <p className="mt-3 max-w-[580px] text-[17px] text-slate-200">
                  Open to AI Engineering, Machine Learning, LLM Systems, and Data Engineering
                  opportunities.
                </p>

                <div className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/6 p-4 hover:border-[#38BDF8]"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-[#38BDF8]" />
                    <div className="min-w-0">
                      <p className="font-tech text-[11px] text-sky-200 uppercase">Email</p>
                      <p className="truncate text-[15px] font-semibold">{SITE_INFO.email}</p>
                    </div>
                  </a>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/6 p-4 hover:border-[#A3E635]"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-[#A3E635]" />
                    <div>
                      <p className="font-tech text-[11px] text-lime-200 uppercase">Phone</p>
                      <p className="text-[15px] font-semibold">{SITE_INFO.phone}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/6 p-4">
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
                    className="flex items-center justify-between rounded-xl border border-white/15 bg-white/6 p-4 hover:border-[#38BDF8]"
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
                    className="flex items-center justify-between rounded-xl border border-white/15 bg-white/6 p-4 hover:border-[#38BDF8]"
                  >
                    <div className="flex items-center gap-3">
                      <BrandGlyph name="github" size={22} surface="dark" />
                      <span className="text-[15px] font-semibold">@ZahraZellazi</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-300" />
                  </a>
                  <div
                    aria-disabled="true"
                    className="flex items-center gap-3 rounded-xl border border-dashed border-white/25 bg-white/4 p-4"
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

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5 font-tech text-[12px] text-slate-400">
                  <span>© {new Date().getFullYear()} {SITE_INFO.name} — The Digital Atelier</span>
                  <button
                    type="button"
                    onClick={() => jumpTo("entrance")}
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

      {/* Continuous Scroll Track Driving the Digital Atelier Camera Orbit */}
      <div
        ref={trackRef}
        className="pointer-events-none relative z-10 w-full"
        style={{ height: "980vh" }}
      >
        {ATELIER_CHAPTERS.map((ch) => (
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
