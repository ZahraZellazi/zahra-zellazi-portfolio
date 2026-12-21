"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { CHAPTERS, SITE_CONFIG } from "@/data/portfolio";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";

interface ChapterNavProps {
  activeChapter: string;
}

export function ChapterNav({ activeChapter }: ChapterNavProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const navChapters = CHAPTERS.filter((c) => c.id !== "entrance" && c.id !== "connect");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="editorial-wrap flex h-[72px] items-center justify-between gap-4">
        {/* Monogram & Concept */}
        <a
          href="#entrance"
          className="group flex items-center gap-3 text-[var(--fg)]"
          aria-label="Zahra Zellazi — back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-bold tracking-tighter transition-colors group-hover:border-[var(--accent)]">
            {SITE_CONFIG.monogram}
            <span className="text-[var(--accent)]">.</span>
          </span>
          <span className="hidden font-tech text-[10px] tracking-[0.2em] text-[var(--fg-muted)] sm:inline-block">
            {SITE_CONFIG.concept}
          </span>
        </a>

        {/* Desktop chapter links */}
        <nav
          aria-label="Portfolio chapters"
          className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 backdrop-blur-md lg:flex"
        >
          {navChapters.map((chapter) => {
            const isActive = activeChapter === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative isolate rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors",
                  isActive
                    ? "text-[var(--fg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--accent-glow)]"
                  />
                )}
                <span className="relative z-10">
                  <span className="font-tech mr-1.5 text-[9px] text-[var(--accent)]">
                    {chapter.number}
                  </span>
                  {chapter.shortLabel}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--fg)]"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </Magnetic>

          <Magnetic strength={0.18} className="hidden sm:block">
            <a
              href="#connect"
              className="group flex items-center gap-1.5 rounded-full bg-[var(--btn-bg)] px-4 py-2 text-[11px] font-semibold text-[var(--btn-fg)] transition-transform hover:-translate-y-0.5"
            >
              Connect
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-chapter-nav"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Hairline scroll progress */}
      <motion.div
        style={{ scaleX: progress, transformOrigin: "0% 50%" }}
        className="h-[1px] w-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-lavender)] to-[var(--accent-ice)] opacity-70"
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-chapter-nav"
            aria-label="Mobile chapter navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[var(--border)] bg-[var(--bg-elevated)]/95 px-6 py-6 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-[var(--border)]">
              {CHAPTERS.map((chapter) => {
                const isActive = activeChapter === chapter.id;
                return (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-3.5 text-sm transition-colors",
                        isActive
                          ? "font-semibold text-[var(--accent-ice)]"
                          : "text-[var(--fg-soft)] hover:text-[var(--fg)]"
                      )}
                    >
                      <span>
                        <span className="font-tech mr-3 text-[10px] text-[var(--accent)]">
                          {chapter.number}
                        </span>
                        {chapter.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
