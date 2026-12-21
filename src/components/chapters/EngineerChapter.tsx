"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, Compass } from "lucide-react";
import { ENGINEER_PILLARS, SITE_CONFIG } from "@/data/portfolio";

export function EngineerChapter() {
  return (
    <section
      id="engineer"
      aria-labelledby="engineer-heading"
      className="relative scroll-mt-20 border-b border-[var(--border)] bg-[var(--bg-elevated)]/40 py-24 sm:py-32"
    >
      <div className="editorial-wrap">
        {/* Chapter header label */}
        <div className="mb-14 flex items-center justify-between border-b border-[var(--border)] pb-5">
          <p className="font-tech text-[10px] tracking-[0.22em] text-[var(--accent)] uppercase">
            CHAPTER 01 — THE ENGINEER
          </p>
          <span className="font-tech text-[10px] tracking-[0.18em] text-[var(--fg-subtle)]">
            PROFILE &amp; FOUNDATION
          </span>
        </div>

        <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* Left: Architectural Monogram Seal & Credentials Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-8"
          >
            {/* Geometric Orbital Monogram */}
            <div className="glass-panel relative flex aspect-square max-w-[320px] flex-col items-center justify-center overflow-hidden rounded-2xl p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, var(--accent-glow), transparent 65%)",
                }}
              />
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[var(--border-strong)]">
                <div className="absolute inset-3 rounded-full border border-dashed border-[var(--accent)]/40" />
                <div className="absolute -inset-3 rounded-full border border-[var(--accent-lavender)]/20" />
                <span className="text-6xl font-semibold tracking-[-0.08em] text-[var(--fg)]">
                  Z<span className="font-editorial italic text-[var(--accent-ice)]">Z</span>
                </span>
                <span className="absolute bottom-7 font-tech text-[8px] tracking-[0.22em] text-[var(--fg-subtle)] uppercase">
                  AI · DATA
                </span>
              </div>
              <p className="relative mt-6 font-tech text-[10px] tracking-[0.18em] text-[var(--fg-muted)] uppercase">
                {SITE_CONFIG.name}
              </p>
            </div>

            {/* Academic Credential Plate */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-glow)] text-[var(--accent-ice)]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--accent)] uppercase">
                    Education · {SITE_CONFIG.education.years}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold leading-snug text-[var(--fg)]">
                    {SITE_CONFIG.education.degree}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">
                    {SITE_CONFIG.education.specialization} —{" "}
                    <span className="font-medium text-[var(--fg-soft)]">
                      {SITE_CONFIG.education.institution}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                <div className="flex items-center gap-2 text-xs text-[var(--fg-soft)]">
                  <Award className="h-4 w-4 text-[var(--accent-lavender)]" />
                  <span>Final Grade</span>
                </div>
                <div className="text-right">
                  <span className="font-tech text-sm font-medium text-[var(--accent-ice)]">
                    {SITE_CONFIG.education.grade}
                  </span>
                  <span className="ml-2 text-[11px] text-[var(--fg-muted)]">
                    {SITE_CONFIG.education.distinction}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Bio & Engineering Pillars */}
          <div className="flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2
                id="engineer-heading"
                className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--fg)]"
              >
                Engineering intelligence with{" "}
                <span className="font-editorial italic text-[1.08em] font-normal text-[var(--accent-ice)]">
                  precision
                </span>{" "}
                and restraint.
              </h2>

              <p className="mt-7 max-w-[640px] text-[15px] leading-[1.9] text-[var(--fg-muted)] sm:text-base">
                I am <strong className="font-semibold text-[var(--fg)]">Zahra Zellazi</strong>, an{" "}
                <span className="text-[var(--fg-soft)]">AI &amp; Data Engineer</span> holding a
                National Engineering Degree in Information Technology with a specialization in{" "}
                <span className="text-[var(--fg-soft)]">Data Science &amp; Artificial Intelligence</span>{" "}
                from <span className="text-[var(--fg-soft)]">ESPRIT (2021–2026)</span>, graduating with a
                final grade of{" "}
                <span className="text-[var(--accent-ice)]">18.5/20 — Excellent Honours</span>.
              </p>

              <p className="mt-5 max-w-[640px] text-[15px] leading-[1.9] text-[var(--fg-muted)] sm:text-base">
                My work lives where applied AI meets dependable data engineering. I care about
                what happens beneath the interface: how messy data is unified into trustworthy
                lakehouses, how language models are constrained to be structured and evaluable,
                and how complex ML ideas become systems people can actually rely on.
              </p>
            </motion.div>

            {/* Three Engineering Principles */}
            <div className="mt-12 grid gap-5 sm:grid-cols-3">
              {ENGINEER_PILLARS.map((pillar, idx) => (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-panel group rounded-xl p-5 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                >
                  <div className="flex items-center justify-between font-tech text-[10px] text-[var(--accent)]">
                    <span>{pillar.index}</span>
                    <Compass className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-12" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-[var(--fg)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-[1.8] text-[var(--fg-muted)]">
                    {pillar.body}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
