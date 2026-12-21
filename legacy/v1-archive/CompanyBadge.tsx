"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CompanyBadgeProps {
  name: string;
  accent?: string;
  className?: string;
}

const COMPANY_STYLES: Record<string, { monogram: string; bg: string; fg: string; ring: string }> = {
  esprit: {
    monogram: "ES",
    bg: "from-red-600/90 to-rose-700/90",
    fg: "text-white",
    ring: "border-red-400/50",
  },
  steg: {
    monogram: "ST",
    bg: "from-sky-500/90 to-blue-700/90",
    fg: "text-white",
    ring: "border-sky-300/50",
  },
  karriery: {
    monogram: "KR",
    bg: "from-violet-500/90 to-indigo-700/90",
    fg: "text-white",
    ring: "border-violet-300/50",
  },
  "tunisair handling": {
    monogram: "TH",
    bg: "from-rose-500/90 to-red-700/90",
    fg: "text-white",
    ring: "border-rose-300/50",
  },
  "littlebig connection (mantu group)": {
    monogram: "LB",
    bg: "from-cyan-400/90 to-blue-600/90",
    fg: "text-slate-950",
    ring: "border-cyan-200/60",
  },
  nvidia: {
    monogram: "NV",
    bg: "from-lime-500/90 to-emerald-700/90",
    fg: "text-slate-950",
    ring: "border-lime-300/50",
  },
  "amazon web services": {
    monogram: "AWS",
    bg: "from-amber-400/90 to-orange-600/90",
    fg: "text-slate-950",
    ring: "border-amber-200/60",
  },
};

export function CompanyBadge({ name, className }: CompanyBadgeProps) {
  const style = COMPANY_STYLES[name.toLowerCase()] ?? {
    monogram: name.slice(0, 2).toUpperCase(),
    bg: "from-sky-500/90 to-violet-600/90",
    fg: "text-white",
    ring: "border-sky-300/40",
  };

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br px-2 font-tech text-[12px] font-bold tracking-wider shadow-lg",
        style.bg,
        style.fg,
        style.ring,
        className
      )}
    >
      {style.monogram}
    </span>
  );
}
