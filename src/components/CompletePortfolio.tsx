"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  ChevronDown,
  ChevronUp,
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
import {
  ABOUT_CONTENT,
  LANGUAGES,
  NAV_SECTIONS,
  SITE_INFO,
} from "@/data/portfolio";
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
import { BrandGlyph, TechBadge } from "@/components/ui/TechLogo";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { cn } from "@/lib/utils";

const ScrollBackdrop3D = dynamic(
  () => import("@/components/world/ScrollBackdrop3D").then((m) => m.ScrollBackdrop3D),
  { ssr: false }
);

export function CompletePortfolio() {
  const scrollProgressRef = useRef(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [expandedExpId, setExpandedExpId] = useState<string>("littlebig-connection");
  const [projectFilter, setProjectFilter] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Continuous GSAP ScrollTrigger driving the persistent 3D backdrop
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      start: 0,
      end: () => document.documentElement.scrollHeight - window.innerHeight,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
        setScrollPct(self.progress);
      },
    });
    return () => trigger.kill();
  }, []);

  // Track active navigation section cleanly
  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit?.target.id) setActiveSection(hit.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.3, 0.5] }
    );
    sections.forEach((sec) => obs.observe(sec));
    return () => obs.disconnect();
  }, []);

  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return ALL_PROJECTS;
    return ALL_PROJECTS.filter((p) => p.tags.includes(projectFilter));
  }, [projectFilter]);

  return (
    <div className="relative min-h-screen w-full">
      {/* Persistent scroll-driven 3D cobalt/violet environment */}
      <ScrollBackdrop3D
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />

      {/* Persistent top navigation */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/12 bg-[#0b1f4b]/85 backdrop-blur-xl">
        <div className="portfolio-wrap flex h-[74px] items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-2.5 text-white"
            aria-label="Zahra Zellazi — Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8] via-[#7C3AED] to-[#F97316] text-sm font-bold text-white shadow-md">
              {SITE_INFO.monogram}
            </span>
            <span className="font-display text-[17px] font-bold tracking-tight">
              {SITE_INFO.name}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_SECTIONS.map((sec) => {
              const active = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors",
                    active
                      ? "bg-white text-[#0b1f4b]"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {sec.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            {SITE_INFO.cvAvailable ? (
              <a
                href={SITE_INFO.cvPath}
                download
                className="hidden items-center gap-1.5 rounded-full bg-[#a3e635] px-4 py-2 text-[13px] font-bold text-slate-950 transition-transform hover:-translate-y-0.5 sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" /> CV
              </a>
            ) : (
              <span
                title="Place your CV PDF at /public/Zahra-Zellazi-CV.pdf to enable download"
                className="hidden cursor-not-allowed items-center gap-1.5 rounded-full border border-dashed border-white/30 bg-white/8 px-3.5 py-1.5 text-[12px] font-medium text-slate-200 sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" /> CV pending
              </span>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Continuous scroll progress indicator */}
        <div className="h-[3px] w-full bg-white/10" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] via-[#F97316] to-[#A3E635]"
            style={{ transform: `scaleX(${Math.max(0.01, Math.min(1, scrollPct))})` }}
          />
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="border-t border-white/12 bg-[#0b1f4b]/98 px-6 py-4 lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col gap-1">
                {NAV_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-[16px] font-medium",
                      activeSection === sec.id
                        ? "bg-white text-[#0b1f4b]"
                        : "text-slate-100 hover:bg-white/10"
                    )}
                  >
                    {sec.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content">
        {/* A. HOME / HERO (over live cobalt 3D scroll world) */}
        <section
          id="home"
          className="relative flex min-h-screen items-center pt-[96px] pb-16 text-white"
        >
          <div className="portfolio-wrap grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-4 py-1.5 text-[13px] font-medium text-sky-100 backdrop-blur-md">
                <span aria-hidden="true">👋</span>
                <span>{SITE_INFO.availability} · {SITE_INFO.location}</span>
              </div>

              <h1 className="mt-6 text-[clamp(3.2rem,6.8vw,5.8rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white">
                {SITE_INFO.name}
              </h1>
              <p className="mt-3 text-[clamp(1.2rem,2.1vw,1.65rem)] font-semibold text-[#7dd3fc]">
                {SITE_INFO.roleLine}
              </p>

              <p className="mt-6 max-w-[650px] text-[clamp(1.1rem,1.8vw,1.3rem)] font-medium leading-[1.55] text-white/95">
                {SITE_INFO.headline}
              </p>
              <p className="mt-3 max-w-[640px] text-[17px] leading-[1.7] text-slate-200">
                {SITE_INFO.intro}
              </p>

              {/* Main disciplines */}
              <div className="mt-6 flex flex-wrap gap-2">
                {SITE_INFO.disciplines.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white backdrop-blur-md"
                  >
                    {d}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#A78BFA] px-6 py-3.5 text-[15px] font-bold text-slate-950 shadow-lg shadow-blue-950/40 transition-transform hover:-translate-y-0.5"
                >
                  Explore My Work 🚀
                </a>

                {SITE_INFO.cvAvailable ? (
                  <a
                    href={SITE_INFO.cvPath}
                    download
                    className="inline-flex items-center gap-2 rounded-full bg-[#A3E635] px-6 py-3.5 text-[15px] font-bold text-slate-950 transition-transform hover:-translate-y-0.5"
                  >
                    <Download className="h-4 w-4" /> Download CV
                  </a>
                ) : (
                  <span
                    title="CV PDF not uploaded yet — place real file at /public/Zahra-Zellazi-CV.pdf"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-white/35 bg-white/8 px-5 py-3 text-[14px] font-medium text-slate-200"
                  >
                    <Download className="h-4 w-4" /> CV PDF pending
                  </span>
                )}

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  Contact
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap items-center gap-5 text-[14px] font-medium text-slate-200">
                <a
                  href={SITE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#7dd3fc]"
                >
                  <BrandGlyph name="linkedin" size={18} surface="dark" /> LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#7dd3fc]"
                >
                  <BrandGlyph name="github" size={18} surface="dark" /> GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                >
                  <ArrowDown className="h-4 w-4" /> Scroll to explore
                </a>
              </div>
            </div>

            {/* Expressive Portrait & Identity Area */}
            <div className="mx-auto w-full max-w-[390px]">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#F97316] p-1 shadow-2xl shadow-blue-950/50">
                <div className="rounded-[1.8rem] bg-[#0b1f4b]/90 p-7 text-center backdrop-blur-xl">
                  <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border-4 border-white/20 bg-gradient-to-br from-[#38BDF8] via-[#818CF8] to-[#FB7185] text-6xl font-bold text-white shadow-xl">
                    ZZ
                  </div>
                  <p className="mt-5 font-display text-2xl font-bold text-white">
                    {SITE_INFO.name}
                  </p>
                  <p className="mt-1 text-[14px] text-sky-200">
                    ESPRIT · 18.5/20 Excellent Honours 🎓
                  </p>
                  <p className="mt-3 text-[13px] text-slate-300">
                    Add your real portrait at{" "}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 text-[12px] text-sky-200">
                      /public/portrait.jpg
                    </code>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* B. ABOUT ME (warm white editorial canvas) */}
        <section id="about" className="relative scroll-mt-20 bg-[#fbf9f5] py-20 sm:py-28">
          <div className="portfolio-wrap">
            <div className="max-w-[780px]">
              <p className="font-tech text-[13px] font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
                01 · About Me
              </p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-slate-950">
                {ABOUT_CONTENT.lead}
              </h2>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-5 text-[18px] leading-[1.75] text-slate-700">
                {ABOUT_CONTENT.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="grid gap-4">
                {ABOUT_CONTENT.strengths.map((s) => (
                  <div
                    key={s.title}
                    className={cn(
                      "rounded-2xl border p-6 transition-transform hover:-translate-y-0.5",
                      s.accent === "cobalt"
                        ? "border-blue-200 bg-blue-50/75"
                        : s.accent === "violet"
                          ? "border-violet-200 bg-violet-50/75"
                          : "border-orange-200 bg-orange-50/75"
                    )}
                  >
                    <h3 className="text-[19px] font-bold text-slate-950">
                      <span aria-hidden="true" className="mr-2">{s.emoji}</span>
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* C. PROFESSIONAL EXPERIENCE (soft neutral canvas) */}
        <section id="experience" className="relative scroll-mt-20 border-t border-slate-200 bg-[#f2efe9] py-20 sm:py-28">
          <div className="portfolio-wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-tech text-[13px] font-semibold tracking-[0.14em] text-[#7C3AED] uppercase">
                  02 · Professional Experience
                </p>
                <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-slate-950">
                  Internships &amp; applied impact
                </h2>
              </div>
              <p className="font-tech text-[13px] text-slate-600">
                4 internships · 2022–2026
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {EXPERIENCES.map((exp) => {
                const isOpen = expandedExpId === exp.id;
                return (
                  <article
                    key={exp.id}
                    className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedExpId(isOpen ? "" : exp.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left transition-colors hover:bg-slate-50/70 sm:p-8"
                    >
                      <div className="flex items-start gap-4 sm:gap-5">
                        <span
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-[16px] font-bold text-white shadow-md ${exp.badgeGradient}`}
                        >
                          {exp.badge}
                        </span>
                        <div>
                          <p className="font-tech text-[12px] font-semibold tracking-[0.08em] text-blue-700 uppercase sm:text-[13px]">
                            {exp.period} · {exp.type}
                          </p>
                          <h3 className="mt-1 text-[clamp(1.45rem,2.6vw,2rem)] font-bold text-slate-950">
                            {exp.company}
                            {exp.group && (
                              <span className="ml-2 text-[15px] font-medium text-slate-500">
                                ({exp.group})
                              </span>
                            )}
                          </h3>
                          <p className="mt-0.5 text-[17px] font-semibold text-violet-700">
                            {exp.role}
                          </p>
                          <p className="mt-2.5 max-w-[780px] text-[16px] leading-relaxed text-slate-700">
                            {exp.summary}
                          </p>
                        </div>
                      </div>
                      <span className="mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600">
                        {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden border-t border-slate-200"
                        >
                          <div className="bg-[#fbf9f5] p-6 sm:p-8">
                            {exp.tracks ? (
                              <div className="grid gap-6 lg:grid-cols-2">
                                {exp.tracks.map((track) => (
                                  <div
                                    key={track.id}
                                    className="rounded-2xl border border-slate-200 bg-white p-6"
                                  >
                                    <span className="inline-block rounded-full bg-blue-100 px-3 py-1 font-tech text-[12px] font-semibold text-blue-800 uppercase">
                                      {track.label}
                                    </span>
                                    <h4 className="mt-3 text-[21px] font-bold text-slate-950">
                                      {track.title}
                                    </h4>
                                    <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                                      <strong>Purpose:</strong> {track.purpose}
                                    </p>
                                    <ul className="mt-4 space-y-2 text-[15px] text-slate-700">
                                      {track.responsibilities.map((r) => (
                                        <li key={r} className="flex gap-2">
                                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                                          <span>{r}</span>
                                        </li>
                                      ))}
                                    </ul>
                                    <p className="mt-4 text-[14px] leading-relaxed text-slate-600">
                                      <strong>Technical approach:</strong> {track.approach}
                                    </p>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                      {track.technologies.map((tech) => (
                                        <TechBadge key={tech} name={tech} surface="light" />
                                      ))}
                                    </div>
                                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-[14px] text-emerald-900">
                                      {track.outcomes.map((o) => (
                                        <li key={o}>✓ {o}</li>
                                      ))}
                                    </ul>
                                    {track.confidentialityNote && (
                                      <p className="mt-3 flex items-start gap-2 text-[12px] text-slate-500">
                                        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                        {track.confidentialityNote}
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="space-y-4">
                                {exp.responsibilities && (
                                  <ul className="space-y-2 text-[16px] text-slate-700">
                                    {exp.responsibilities.map((r) => (
                                      <li key={r} className="flex gap-2.5">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
                                        <span>{r}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                                {exp.technologies && exp.technologies.length > 0 && (
                                  <div className="flex flex-wrap gap-2 pt-2">
                                    {exp.technologies.map((tech) => (
                                      <TechBadge key={tech} name={tech} surface="light" />
                                    ))}
                                  </div>
                                )}
                                {exp.outcomes && (
                                  <ul className="space-y-1.5 border-t border-slate-200 pt-4 text-[15px] text-slate-700">
                                    {exp.outcomes.map((o) => (
                                      <li key={o}>✓ {o}</li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* D. ALL 11 PROJECTS ARCHIVE */}
        <section id="projects" className="relative scroll-mt-20 border-t border-slate-200 bg-[#fbf9f5] py-20 sm:py-28">
          <div className="portfolio-wrap">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-tech text-[13px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
                  03 · Complete Project Archive
                </p>
                <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-slate-950">
                  All {ALL_PROJECTS.length} engineering &amp; data projects
                </h2>
              </div>

              <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
                {PROJECT_FILTERS.map((cat) => {
                  const active = projectFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setProjectFilter(cat)}
                      className={cn(
                        "rounded-full border px-4 py-2 text-[13px] font-semibold transition-all",
                        active
                          ? "border-[#0b1f4b] bg-[#0b1f4b] text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-700"
                      )}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
                >
                  <ProjectArtwork type={project.visualType} compact />

                  <div className="flex flex-1 flex-col p-2 pt-4">
                    <p className="font-tech text-[12px] font-semibold text-blue-700 uppercase">
                      {project.emoji} {project.category}
                    </p>
                    <h3 className="mt-2 text-[22px] font-bold leading-snug text-slate-950">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600">
                      {project.overview}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <TechBadge key={tech} name={tech} surface="light" className="px-2.5 py-1 text-[12px]" />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="mt-5 inline-flex items-center justify-between rounded-full bg-slate-950 px-4 py-2.5 text-[14px] font-semibold text-white transition-colors group-hover:bg-[#2563EB]"
                    >
                      View full case study
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* E. EDUCATION & F. CERTIFICATIONS (deep cobalt accent band over 3D world) */}
        <section id="education" className="relative scroll-mt-20 py-20 text-white sm:py-28">
          <div className="portfolio-wrap space-y-14">
            {/* ESPRIT Highlight */}
            <div className="rounded-3xl border border-white/18 bg-gradient-to-br from-[#0b1f4b]/90 via-[#1d2d6b]/88 to-[#3b1d70]/88 p-8 shadow-2xl backdrop-blur-xl sm:p-12">
              <p className="font-tech text-[13px] font-semibold tracking-[0.14em] text-[#a3e635] uppercase">
                04 · Education
              </p>
              <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-[760px]">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 font-bold text-white shadow-lg">
                      ES
                    </span>
                    <div>
                      <p className="text-[14px] font-medium text-sky-200">{EDUCATION.period}</p>
                      <h2 className="text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold text-white">
                        {EDUCATION.institution}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-2 text-[16px] text-slate-300">{EDUCATION.fullName}</p>
                  <h3 className="mt-4 text-[clamp(1.25rem,2.2vw,1.65rem)] font-semibold text-white">
                    {EDUCATION.degree}
                  </h3>
                  <p className="mt-1 text-[17px] text-sky-200">{EDUCATION.specialization}</p>

                  <ul className="mt-5 space-y-2 text-[16px] text-slate-200">
                    {EDUCATION.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-[#a3e635]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="shrink-0 rounded-2xl border border-[#a3e635]/40 bg-[#a3e635]/15 px-7 py-6 text-center">
                  <p className="font-tech text-[12px] tracking-[0.12em] text-[#d9f99d] uppercase">
                    Final Result
                  </p>
                  <p className="mt-1 font-display text-[clamp(2.4rem,4vw,3.4rem)] font-bold text-white">
                    {EDUCATION.grade}
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#bef264]">
                    {EDUCATION.honours}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-white/14 pt-6">
                {EDUCATION.relevantCoursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-white/18 bg-white/10 px-3.5 py-1.5 text-[13px] text-slate-100"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <p className="font-tech text-[13px] font-semibold tracking-[0.14em] text-sky-300 uppercase">
                05 · Certifications
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {CERTIFICATIONS.map((cert) => (
                  <article
                    key={cert.id}
                    className="rounded-2xl border border-white/16 bg-[#0b1f4b]/85 p-6 backdrop-blur-xl"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <BrandGlyph name={cert.brandKey} size={26} surface="dark" />
                      <Award className="h-4 w-4 text-sky-300" />
                    </div>
                    <p className="mt-4 font-tech text-[12px] text-sky-300 uppercase">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ""}
                    </p>
                    <h3 className="mt-1.5 text-[16px] font-bold leading-snug text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-[13px] text-slate-300">{cert.category}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* G. TECHNICAL SKILLS & H. LANGUAGES */}
        <section id="skills" className="relative scroll-mt-20 border-t border-slate-200 bg-[#fbf9f5] py-20 sm:py-28">
          <div className="portfolio-wrap">
            <p className="font-tech text-[13px] font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
              06 · Technical Skills
            </p>
            <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-slate-950">
              Comprehensive engineering stack
            </h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <article
                  key={group.id}
                  className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-xl text-white shadow-sm ${group.accent}`}
                      aria-hidden="true"
                    >
                      {group.emoji}
                    </span>
                    <div>
                      <h3 className="text-[21px] font-bold text-slate-950">
                        {group.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    {group.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <TechBadge key={skill} name={skill} surface="light" />
                    ))}
                  </div>
                </article>
              ))}

              {/* Languages card alongside skills for clean balance */}
              <article className="flex flex-col justify-between rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 to-sky-50 p-7">
                <div>
                  <p className="flex items-center gap-2 font-tech text-[13px] font-semibold text-violet-700 uppercase">
                    <Globe className="h-4 w-4" /> Languages
                  </p>
                  <h3 className="mt-2 text-[22px] font-bold text-slate-950">
                    Working &amp; spoken languages
                  </h3>
                  <div className="mt-5 space-y-3">
                    {LANGUAGES.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white bg-white/90 px-4 py-3 shadow-sm"
                      >
                        <div>
                          <p className="text-[16px] font-bold text-slate-950">{lang.name}</p>
                          <p className="text-[13px] text-slate-600">{lang.context}</p>
                        </div>
                        <span className="rounded-full bg-slate-900 px-3 py-1 font-tech text-[12px] font-semibold text-white">
                          {lang.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* I. CONTACT & FOOTER */}
        <section id="contact" className="relative scroll-mt-20 py-20 text-white sm:py-28">
          <div className="portfolio-wrap">
            <div className="rounded-3xl border border-white/18 bg-[#0b1f4b]/90 p-8 shadow-2xl backdrop-blur-xl sm:p-12">
              <p className="font-tech text-[13px] font-semibold tracking-[0.14em] text-[#a3e635] uppercase">
                07 · Contact
              </p>
              <h2 className="mt-3 text-[clamp(2.3rem,4.8vw,4rem)] font-bold leading-[1.06] tracking-[-0.035em] text-white">
                Let&apos;s build something meaningful together.
              </h2>
              <p className="mt-4 max-w-[620px] text-[18px] leading-relaxed text-slate-200">
                Reach out for AI Engineering, Machine Learning, LLM Systems, or Data
                Engineering opportunities — or just to talk architecture and data.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/18 bg-white/10 p-5 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white/15"
                >
                  <Mail className="h-6 w-6 shrink-0 text-[#38BDF8]" />
                  <div className="min-w-0">
                    <p className="font-tech text-[12px] text-sky-200 uppercase">Email</p>
                    <p className="truncate text-[15px] font-semibold text-white">
                      {SITE_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/18 bg-white/10 p-5 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white/15"
                >
                  <Phone className="h-6 w-6 shrink-0 text-[#A3E635]" />
                  <div>
                    <p className="font-tech text-[12px] text-lime-200 uppercase">Phone</p>
                    <p className="text-[15px] font-semibold text-white">{SITE_INFO.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/18 bg-white/10 p-5">
                  <MapPin className="h-6 w-6 shrink-0 text-[#FB923C]" />
                  <div>
                    <p className="font-tech text-[12px] text-orange-200 uppercase">Location</p>
                    <p className="text-[15px] font-semibold text-white">{SITE_INFO.location}</p>
                  </div>
                </div>

                <a
                  href={SITE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/18 bg-white/10 p-5 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white/15"
                >
                  <div className="flex items-center gap-3.5">
                    <BrandGlyph name="linkedin" size={24} surface="dark" />
                    <div>
                      <p className="font-tech text-[12px] text-sky-200 uppercase">LinkedIn</p>
                      <p className="text-[15px] font-semibold text-white">in/zellazi-zahra</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-sky-200" />
                </a>

                <a
                  href={SITE_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/18 bg-white/10 p-5 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white/15"
                >
                  <div className="flex items-center gap-3.5">
                    <BrandGlyph name="github" size={24} surface="dark" />
                    <div>
                      <p className="font-tech text-[12px] text-slate-300 uppercase">GitHub</p>
                      <p className="text-[15px] font-semibold text-white">@ZahraZellazi</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-300" />
                </a>

                {SITE_INFO.cvAvailable ? (
                  <a
                    href={SITE_INFO.cvPath}
                    download
                    className="flex items-center justify-between gap-3 rounded-2xl bg-[#A3E635] p-5 font-bold text-slate-950 transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <Download className="h-6 w-6 shrink-0" />
                      <div>
                        <p className="font-tech text-[12px] uppercase">Curriculum Vitae</p>
                        <p className="text-[15px]">Download PDF</p>
                      </div>
                    </div>
                  </a>
                ) : (
                  <div
                    aria-disabled="true"
                    className="flex items-center gap-3.5 rounded-2xl border border-dashed border-white/30 bg-white/5 p-5"
                  >
                    <Download className="h-6 w-6 shrink-0 text-slate-400" />
                    <div>
                      <p className="font-tech text-[12px] text-slate-300 uppercase">CV PDF Pending</p>
                      <p className="text-[13px] text-slate-400">
                        Add /public/Zahra-Zellazi-CV.pdf
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/14 pt-6 font-tech text-[12px] text-slate-300">
                <span>© {new Date().getFullYear()} {SITE_INFO.name}</span>
                <span>{SITE_INFO.roleLine}</span>
                <a
                  href="#home"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#38BDF8]"
                >
                  Back to top <ArrowUp className="h-4 w-4" />
                </a>
              </footer>
            </div>
          </div>
        </section>
      </main>

      {/* Complete Case Study Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
