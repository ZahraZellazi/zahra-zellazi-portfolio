"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Globe, Sparkles } from "lucide-react";
import {
  CERTIFICATIONS,
  LANGUAGES,
  TECHNICAL_INTERESTS,
} from "@/data/portfolio";

export function BeyondChapter() {
  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="relative scroll-mt-20 border-b border-[var(--border)] bg-[var(--bg-elevated)]/40 py-24 sm:py-32"
    >
      <div className="editorial-wrap">
        <div className="mb-14 flex items-center justify-between border-b border-[var(--border)] pb-5">
          <p className="font-tech text-[10px] tracking-[0.22em] text-[var(--accent)] uppercase">
            CHAPTER 05 — BEYOND THE CODE
          </p>
          <span className="font-tech text-[10px] tracking-[0.18em] text-[var(--fg-subtle)]">
            CREDENTIALS · LANGUAGES · CURIOSITY
          </span>
        </div>

        <h2
          id="beyond-heading"
          className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--fg)]"
        >
          Depth beyond a single{" "}
          <span className="font-editorial italic text-[1.08em] font-normal text-[var(--accent-lavender)]">
            discipline.
          </span>
        </h2>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Left: Certifications */}
          <div>
            <div className="mb-5 flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
              <Award className="h-3.5 w-3.5 text-[var(--accent)]" />
              Certifications
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-panel group rounded-2xl p-6 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-tech text-[10px] tracking-[0.16em] text-[var(--accent-ice)] uppercase">
                      {cert.issuer}
                    </span>
                    <span className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-0.5 font-tech text-[9px] text-[var(--fg-muted)]">
                      {cert.domain}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold leading-snug text-[var(--fg)] sm:text-lg">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.8] text-[var(--fg-muted)] sm:text-[13px]">
                    {cert.focus}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Right: Languages & Technical Interests */}
          <div className="flex flex-col gap-8">
            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel rounded-2xl p-6 sm:p-7"
            >
              <div className="mb-5 flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
                Languages
              </div>

              <div className="divide-y divide-[var(--border)]">
                {LANGUAGES.map((lang) => (
                  <div key={lang.name} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[var(--fg)]">
                        {lang.name}
                      </span>
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${lang.name}: ${lang.level}`}
                      >
                        {[1, 2, 3, 4, 5].map((bar) => (
                          <span
                            key={bar}
                            className={`h-1.5 w-4 rounded-full transition-colors ${
                              bar <= lang.bars
                                ? "bg-[var(--accent)]"
                                : "bg-[var(--border)]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1 font-tech text-[10px] text-[var(--accent-ice)]">
                      {lang.level}
                    </p>
                    <p className="mt-1 text-xs text-[var(--fg-muted)]">
                      {lang.proficiencyNote}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Technical Interests */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel rounded-2xl p-6 sm:p-7"
            >
              <div className="mb-5 flex items-center gap-2 font-tech text-[10px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-lavender)]" />
                Technical Curiosities
              </div>

              <div className="flex flex-wrap gap-2">
                {TECHNICAL_INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/60 px-3.5 py-1.5 text-xs text-[var(--fg-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--fg)]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
