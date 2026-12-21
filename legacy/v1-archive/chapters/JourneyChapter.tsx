"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { JOURNEY, PROJECTS } from "@/data/portfolio";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

interface JourneyChapterProps {
  onSelectProject: (projectId: string) => void;
}

export function JourneyChapter({ onSelectProject }: JourneyChapterProps) {
  const [activeIndex, setActiveIndex] = useState(JOURNEY.length - 1);
  const sectionRef = useRef<HTMLElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useTheme();

  const activeEntry = JOURNEY[activeIndex];

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !railFillRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        railFillRef.current,
        { scaleX: 0.08 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "center 40%",
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const relatedProjects = PROJECTS.filter((p) =>
    activeEntry.relatedProjectIds.includes(p.id)
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="relative scroll-mt-20 border-b border-[var(--border)] py-24 sm:py-32"
    >
      <div className="editorial-wrap">
        <div className="mb-14 flex items-center justify-between border-b border-[var(--border)] pb-5">
          <p className="font-tech text-[10px] tracking-[0.22em] text-[var(--accent)] uppercase">
            CHAPTER 02 — THE JOURNEY
          </p>
          <span className="font-tech text-[10px] tracking-[0.18em] text-[var(--fg-subtle)]">
            2022 → 2026
          </span>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2
              id="journey-heading"
              className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--fg)]"
            >
              Learning by{" "}
              <span className="font-editorial italic text-[1.08em] font-normal text-[var(--accent-ice)]">
                building.
              </span>
            </h2>
            <p className="mt-4 max-w-[540px] text-sm leading-[1.85] text-[var(--fg-muted)] sm:text-[15px]">
              A chronological progression from early industrial engineering exposure through full
              stack software development, predictive data science, and modern AI &amp; data
              engineering.
            </p>
          </div>
          <p className="font-tech text-[10px] tracking-[0.16em] text-[var(--fg-subtle)] uppercase">
            Select a milestone to inspect
          </p>
        </div>

        {/* Horizontal Interactive Chronology Rail */}
        <div className="relative mt-14">
          {/* Track background */}
          <div className="relative mb-8 hidden h-px w-full bg-[var(--border)] md:block">
            <div
              ref={railFillRef}
              style={{ transformOrigin: "0% 50%" }}
              className="absolute inset-0 bg-gradient-to-r from-[var(--accent)] via-[var(--accent-lavender)] to-[var(--accent-ice)]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Experience timeline milestones"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 md:gap-4"
          >
            {JOURNEY.map((entry, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`journey-panel-${entry.id}`}
                  id={`journey-tab-${entry.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "group relative rounded-xl border p-5 text-left transition-all duration-300",
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--surface-strong)] shadow-[0_0_32px_var(--accent-glow)]"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                  )}
                >
                  {/* Node indicator dot aligned along the desktop timeline */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "hidden h-2.5 w-2.5 rounded-full border transition-all md:absolute md:-top-[37px] md:left-5 md:block",
                      isSelected
                        ? "border-[var(--accent-ice)] bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]"
                        : "border-[var(--border-strong)] bg-[var(--bg)] group-hover:border-[var(--accent)]"
                    )}
                  />
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-tech text-lg font-medium tracking-tight transition-colors",
                        isSelected ? "text-[var(--accent-ice)]" : "text-[var(--fg-soft)]"
                      )}
                    >
                      {entry.year}
                    </span>
                    <span className="font-tech text-[9px] tracking-[0.14em] text-[var(--fg-subtle)] uppercase">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-[var(--fg)]">
                    {entry.organization}
                  </p>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">{entry.track}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Milestone Detail Stage */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEntry.id}
              id={`journey-panel-${activeEntry.id}`}
              role="tabpanel"
              aria-labelledby={`journey-tab-${activeEntry.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel-strong relative overflow-hidden rounded-2xl p-7 sm:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--accent-glow)] blur-3xl"
              />

              <div className="relative z-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
                <div>
                  <div className="flex flex-wrap items-center gap-3 font-tech text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5" />
                      {activeEntry.period}
                    </span>
                    <span className="text-[var(--border-strong)]">·</span>
                    <span className="text-[var(--fg-muted)]">{activeEntry.track}</span>
                  </div>

                  <h3 className="mt-4 text-2xl font-medium tracking-[-0.025em] text-[var(--fg)] sm:text-3xl">
                    {activeEntry.role}{" "}
                    <span className="font-editorial italic text-[var(--accent-ice)]">
                      @ {activeEntry.organization}
                    </span>
                  </h3>

                  <p className="mt-4 max-w-[650px] text-sm leading-[1.9] text-[var(--fg-muted)] sm:text-[15px]">
                    {activeEntry.summary}
                  </p>

                  <div className="mt-7">
                    <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                      Focus Areas
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {activeEntry.focusAreas.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[var(--fg-soft)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right: Stack & Cross-linked Case Studies */}
                <div className="flex flex-col justify-between gap-8 border-t border-[var(--border)] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <div>
                    <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                      Technologies &amp; Themes
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {activeEntry.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-1 font-tech text-[10px] text-[var(--fg-soft)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {relatedProjects.length > 0 && (
                    <div>
                      <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                        Related Case Studies
                      </p>
                      <div className="mt-3 space-y-2.5">
                        {relatedProjects.map((project) => (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => onSelectProject(project.id)}
                            className="group flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
                          >
                            <div>
                              <span className="font-tech text-[9px] text-[var(--accent)]">
                                CASE {project.index}
                              </span>
                              <p className="mt-0.5 text-xs font-semibold text-[var(--fg)]">
                                {project.title}
                              </p>
                            </div>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-ice)]" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
