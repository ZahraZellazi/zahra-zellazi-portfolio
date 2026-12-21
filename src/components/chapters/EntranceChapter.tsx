"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { Magnetic } from "@/components/ui/Magnetic";
import { useTheme } from "@/components/providers/ThemeProvider";

const NeuralCore = dynamic(
  () => import("@/components/three/NeuralCore").then((m) => m.NeuralCore),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 rounded-full border border-[var(--border-strong)] bg-[var(--accent-glow)] blur-xl" />
      </div>
    ),
  }
);

const TICKER_ITEMS = [
  "AI ENGINEERING & LLMs",
  "DATA LAKEHOUSES",
  "SEMANTIC MATCHING",
  "MACHINE LEARNING",
  "CLOUD & MLOps",
  "RETRIEVAL-AUGMENTED GENERATION",
  "COMPUTER VISION",
];

export function EntranceChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const { prefersReducedMotion } = useTheme();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (copyRef.current) {
        gsap.to(copyRef.current, {
          y: -48,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "25% top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (visualRef.current) {
        gsap.to(visualRef.current, {
          y: -26,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="entrance"
      aria-label="Chapter 00: The Entrance"
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip pt-[84px]"
    >
      {/* Atmospheric top illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--vignette)" }}
      />
      {/* Subtle architectural coordinate grid fading outward */}
      <div
        aria-hidden="true"
        className="arch-grid pointer-events-none absolute inset-0 opacity-60"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 38%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 38%, black 20%, transparent 100%)",
        }}
      />

      {/* Main Entrance Stage */}
      <div className="editorial-wrap relative z-10 grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:py-12">
        {/* Left: Editorial Narrative */}
        <div ref={copyRef} className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 flex flex-wrap items-center gap-3 font-tech text-[10px] tracking-[0.2em] text-[var(--fg-muted)] uppercase"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 backdrop-blur-sm">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--status-ok)] shadow-[0_0_10px_var(--status-ok)]"
                aria-hidden="true"
              />
              CH 00 — {SITE_CONFIG.concept}
            </span>
            <span className="hidden h-px w-8 bg-[var(--border-strong)] sm:inline-block" />
            <span className="text-[var(--fg-subtle)]">{SITE_CONFIG.role}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.85rem,6vw,5.4rem)] font-medium leading-[1.02] tracking-[-0.045em] text-[var(--fg)]"
          >
            From data to{" "}
            <span className="font-editorial italic text-[1.08em] font-normal tracking-[-0.025em] text-[var(--accent-ice)]">
              intelligence.
            </span>
            <br />
            From ideas to{" "}
            <span className="font-editorial italic text-[1.08em] font-normal tracking-[-0.025em] text-[var(--accent-lavender)]">
              systems.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-[520px] text-[15px] leading-[1.85] text-[var(--fg-muted)] sm:text-base"
          >
            An interactive digital monograph of{" "}
            <span className="font-semibold text-[var(--fg-soft)]">
              {SITE_CONFIG.name}
            </span>{" "}
            — engineering reliable AI workflows, modern lakehouse foundations,
            and intelligent applications built to endure beyond the prototype.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <Magnetic strength={0.18}>
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--btn-bg)] px-6 py-3.5 text-xs font-semibold tracking-wide text-[var(--btn-fg)] transition-transform hover:-translate-y-0.5"
              >
                Explore selected work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.14}>
              <a
                href="#engineer"
                className="group inline-flex items-center gap-1.5 border-b border-[var(--border-strong)] pb-1 text-xs font-medium text-[var(--fg-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--fg)]"
              >
                Meet the engineer
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
          </motion.div>

          {/* Architectural metadata strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-12 grid max-w-[540px] grid-cols-2 gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-3"
          >
            <div>
              <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                Institution
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[var(--fg-soft)]">
                {SITE_CONFIG.education.institution} · {SITE_CONFIG.education.years}
              </p>
            </div>
            <div>
              <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                Distinction
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[var(--accent-ice)]">
                {SITE_CONFIG.education.grade} · Honours
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                Core Focus
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[var(--fg-soft)]">
                LLMs · Lakehouse · ML
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: Interactive 3D Neural Core */}
        <motion.div
          ref={visualRef}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="mb-2.5 flex items-center justify-between px-1 font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
            <span>FIG. 00 — NEURAL TOPOLOGY</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
              <Sparkles className="h-3 w-3" />
              INTERACTIVE 3D
            </span>
          </div>

          <div className="glass-panel relative h-[360px] w-full overflow-hidden rounded-2xl sm:h-[440px] lg:h-[500px]">
            {/* Internal ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, var(--accent-glow), transparent 60%), radial-gradient(circle at 75% 25%, var(--accent-lavender-glow), transparent 45%)",
              }}
            />
            {/* Coordinate corner annotations */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-5 z-10 font-tech text-[9px] tracking-[0.16em] text-[var(--fg-subtle)]"
            >
              01 · DATA LAYER
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-5 z-10 font-tech text-[9px] tracking-[0.16em] text-[var(--fg-subtle)]"
            >
              02 · LATENT SPACE
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 left-4 z-10 font-tech text-[9px] tracking-[0.16em] text-[var(--fg-subtle)]"
            >
              MOVE POINTER TO ORBIT
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 right-4 z-10 font-tech text-[9px] tracking-[0.16em] text-[var(--accent-ice)]"
            >
              03 · SYSTEMS
            </div>

            <NeuralCore scrollProgressRef={scrollProgressRef} />
          </div>

          <div className="mt-2.5 flex items-center justify-between px-1 font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
            <span>STRUCTURED · GROUNDED · IN MOTION</span>
            <span>00 / 06</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue & subtle ticker band */}
      <div className="relative z-10">
        <div className="editorial-wrap flex items-center justify-between pb-5 font-tech text-[10px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
          <a
            href="#engineer"
            className="group inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-ice)]"
          >
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            Scroll to begin the narrative
          </a>
          <span className="hidden sm:inline">{SITE_CONFIG.location} · {SITE_CONFIG.education.years}</span>
        </div>

        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[var(--border)] bg-[var(--bg-elevated)]/65 py-3.5 backdrop-blur-sm"
        >
          <div className="marquee-track font-tech text-[10px] tracking-[0.22em] text-[var(--fg-subtle)] uppercase">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 pr-8">
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-[var(--accent)] opacity-70" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
