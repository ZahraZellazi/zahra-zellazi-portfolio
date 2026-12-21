"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MinusCircle,
} from "lucide-react";
import { CONTACT_LINKS, SITE_CONFIG, type ContactLink } from "@/data/portfolio";
import { Magnetic } from "@/components/ui/Magnetic";

const LINK_ICONS: Record<ContactLink["id"], React.ElementType> = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  cv: FileText,
};

export function ConnectChapter() {
  const year = new Date().getFullYear();
  const hasAnyLiveLink = CONTACT_LINKS.some((link) => Boolean(link.href));

  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="relative scroll-mt-20 overflow-hidden pt-24 pb-10 sm:pt-32"
    >
      {/* Atmospheric closing glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 100%, var(--accent-glow), transparent 72%)",
        }}
      />

      <div className="editorial-wrap relative z-10">
        <div className="mb-14 flex items-center justify-between border-b border-[var(--border)] pb-5">
          <p className="font-tech text-[10px] tracking-[0.22em] text-[var(--accent)] uppercase">
            CHAPTER 06 — LET&apos;S CONNECT
          </p>
          <span className="font-tech text-[10px] tracking-[0.18em] text-[var(--fg-subtle)]">
            {SITE_CONFIG.availability}
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[780px]"
        >
          <h2
            id="connect-heading"
            className="text-[clamp(2.8rem,6.4vw,5.6rem)] font-medium leading-[1.02] tracking-[-0.045em] text-[var(--fg)]"
          >
            Have a problem worth{" "}
            <span className="font-editorial italic text-[1.08em] font-normal text-[var(--accent-ice)]">
              engineering?
            </span>
          </h2>
          <p className="mt-6 max-w-[540px] text-[15px] leading-[1.85] text-[var(--fg-muted)] sm:text-base">
            Whether it involves applied LLM reliability, unified data architectures, machine
            learning research, or thoughtful engineering collaborations, I would be glad to
            connect.
          </p>
        </motion.div>

        {/* Honest Contact Channel Grid */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_LINKS.map((link) => {
            const Icon = LINK_ICONS[link.id];
            const isConfigured = Boolean(link.href);

            if (isConfigured && link.href) {
              const isExternal = link.href.startsWith("http");
              return (
                <Magnetic key={link.id} strength={0.12}>
                  <a
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={
                      isExternal
                        ? `${link.label}: ${link.handle} (opens in a new tab)`
                        : `${link.label}: ${link.handle}`
                    }
                    className="glass-panel group flex h-full flex-col justify-between rounded-2xl p-6 transition-all hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-[var(--accent-ice)]" />
                      <ArrowUpRight className="h-4 w-4 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-ice)]" />
                    </div>
                    <div className="mt-8">
                      <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                        {link.label}
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-[var(--fg)]">
                        {link.handle}
                      </p>
                    </div>
                  </a>
                </Magnetic>
              );
            }

            return (
              <div
                key={link.id}
                aria-disabled="true"
                className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)]/45 p-6 opacity-80"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-[var(--fg-subtle)]" />
                  <MinusCircle className="h-4 w-4 text-[var(--fg-subtle)]" />
                </div>
                <div className="mt-8">
                  <p className="font-tech text-[9px] tracking-[0.18em] text-[var(--fg-subtle)] uppercase">
                    {link.label}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[var(--fg-muted)]">
                    {link.handle}
                  </p>
                  <p className="mt-2 font-tech text-[9px] leading-relaxed text-[var(--fg-subtle)]">
                    {link.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {!hasAnyLiveLink && (
          <p className="mt-5 font-tech text-[10px] tracking-[0.08em] text-[var(--fg-subtle)]">
            No placeholder URLs are rendered as active links. Add your real contact details and
            public CV path in{" "}
            <code className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[var(--accent-ice)]">
              src/data/portfolio.ts
            </code>{" "}
            before publishing.
          </p>
        )}

        {/* Footer */}
        <footer className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-7 font-tech text-[10px] tracking-[0.16em] text-[var(--fg-subtle)] uppercase sm:flex-row sm:items-center">
          <span>
            © {year} {SITE_CONFIG.name}
          </span>
          <span className="hidden md:inline">{SITE_CONFIG.concept}</span>
          <a
            href="#entrance"
            className="group inline-flex items-center gap-1.5 text-[var(--fg-soft)] transition-colors hover:text-[var(--accent-ice)]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </footer>
      </div>
    </section>
  );
}
