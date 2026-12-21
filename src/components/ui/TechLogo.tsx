"use client";

import React from "react";
import {
  siApachehadoop,
  siApachespark,
  siDatabricks,
  siDocker,
  siExpress,
  siFastapi,
  siFlask,
  siGit,
  siGithub,
  siGitlab,
  siHelm,
  siHuggingface,
  siJavascript,
  siJupyter,
  siKeras,
  siKubernetes,
  siLangchain,
  siLiquibase,
  siMeta,
  siMlflow,
  siMongodb,
  siMysql,
  siNeo4j,
  siNodedotjs,
  siNumpy,
  siNvidia,
  siOpencv,
  siPandas,
  siPostgresql,
  siPrefect,
  siPython,
  siPytorch,
  siR,
  siRabbitmq,
  siReact,
  siScikitlearn,
  siTensorflow,
  siTerraform,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/utils";

interface BrandEntry {
  icon?: SimpleIcon;
  color: string;
  darkColor?: string;
  kind?:
    | "azure"
    | "aws"
    | "dbt"
    | "openai"
    | "sql"
    | "delta"
    | "linkedin"
    | "hashgraph"
    | "powerbi";
}

const BRAND_MAP: Record<string, BrandEntry> = {
  python: { icon: siPython, color: "#3776AB", darkColor: "#60A5FA" },
  javascript: { icon: siJavascript, color: "#CA8A04", darkColor: "#FACC15" },
  typescript: { icon: siTypescript, color: "#2563EB", darkColor: "#60A5FA" },
  r: { icon: siR, color: "#276DC3", darkColor: "#60A5FA" },
  pytorch: { icon: siPytorch, color: "#EE4C2C" },
  tensorflow: { icon: siTensorflow, color: "#FF6F00" },
  keras: { icon: siKeras, color: "#D00000", darkColor: "#F87171" },
  "scikit-learn": { icon: siScikitlearn, color: "#EA580C", darkColor: "#FDBA74" },
  "hugging face": { icon: siHuggingface, color: "#D97706", darkColor: "#FFD21E" },
  langchain: { icon: siLangchain, color: "#0284C7", darkColor: "#7FC8FF" },
  "azure databricks": { icon: siDatabricks, color: "#FF3621" },
  databricks: { icon: siDatabricks, color: "#FF3621" },
  pyspark: { icon: siApachespark, color: "#E25A1C" },
  "apache spark": { icon: siApachespark, color: "#E25A1C" },
  hadoop: { icon: siApachehadoop, color: "#0284C7", darkColor: "#66CCFF" },
  mysql: { icon: siMysql, color: "#0369A1", darkColor: "#58A6D6" },
  postgresql: { icon: siPostgresql, color: "#336791", darkColor: "#60A5FA" },
  mongodb: { icon: siMongodb, color: "#15803D", darkColor: "#4ADE80" },
  neo4j: { icon: siNeo4j, color: "#2563EB", darkColor: "#60A5FA" },
  docker: { icon: siDocker, color: "#2563EB", darkColor: "#60A5FA" },
  kubernetes: { icon: siKubernetes, color: "#326CE5", darkColor: "#60A5FA" },
  mlflow: { icon: siMlflow, color: "#0284C7", darkColor: "#38BDF8" },
  opencv: { icon: siOpencv, color: "#5C3EE8", darkColor: "#A78BFA" },
  pandas: { icon: siPandas, color: "#312E81", darkColor: "#C4B5FD" },
  numpy: { icon: siNumpy, color: "#0369A1", darkColor: "#38BDF8" },
  jupyter: { icon: siJupyter, color: "#EA580C" },
  react: { icon: siReact, color: "#0284C7", darkColor: "#61DAFB" },
  "node.js": { icon: siNodedotjs, color: "#15803D", darkColor: "#4ADE80" },
  "express.js": { icon: siExpress, color: "#0F172A", darkColor: "#CBD5E1" },
  flask: { icon: siFlask, color: "#0284C7", darkColor: "#38BDF8" },
  fastapi: { icon: siFastapi, color: "#009688", darkColor: "#2DD4BF" },
  prefect: { icon: siPrefect, color: "#1D4ED8", darkColor: "#60A5FA" },
  git: { icon: siGit, color: "#F05032" },
  gitlab: { icon: siGitlab, color: "#FC6D26" },
  github: { icon: siGithub, color: "#0F172A", darkColor: "#F8FAFC" },
  terraform: { icon: siTerraform, color: "#7B42BC", darkColor: "#A78BFA" },
  helm: { icon: siHelm, color: "#0F1689", darkColor: "#818CF8" },
  liquibase: { icon: siLiquibase, color: "#2962FF", darkColor: "#60A5FA" },
  rabbitmq: { icon: siRabbitmq, color: "#FF6600" },
  nvidia: { icon: siNvidia, color: "#65A30D", darkColor: "#84CC16" },
  "llama 3": { icon: siMeta, color: "#0467DF", darkColor: "#60A5FA" },
  azure: { color: "#0284C7", darkColor: "#38BDF8", kind: "azure" },
  "azure openai": { color: "#0284C7", darkColor: "#38BDF8", kind: "azure" },
  "azure cognitive search": { color: "#0284C7", darkColor: "#38BDF8", kind: "azure" },
  "azure blob storage": { color: "#0284C7", darkColor: "#38BDF8", kind: "azure" },
  "cosmos db": { color: "#0284C7", darkColor: "#38BDF8", kind: "azure" },
  "gpt-4.1": { color: "#059669", darkColor: "#34D399", kind: "openai" },
  "gpt-4.1 mini": { color: "#059669", darkColor: "#34D399", kind: "openai" },
  aws: { color: "#EA580C", darkColor: "#FBBF24", kind: "aws" },
  dbt: { color: "#FF694B", kind: "dbt" },
  "delta lake": { color: "#0891B2", darkColor: "#22D3EE", kind: "delta" },
  sql: { color: "#2563EB", darkColor: "#60A5FA", kind: "sql" },
  "power bi": { color: "#D97706", darkColor: "#FBBF24", kind: "powerbi" },
  linkedin: { color: "#0A66C2", darkColor: "#38A8FF", kind: "linkedin" },
  hashgraph: { color: "#4F46E5", darkColor: "#A5B4FC", kind: "hashgraph" },
};

export function BrandGlyph({
  name,
  size = 16,
  surface = "light",
}: {
  name: string;
  size?: number;
  surface?: "light" | "dark";
}) {
  const entry = BRAND_MAP[name.trim().toLowerCase()];
  if (!entry) {
    return (
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED]"
      />
    );
  }
  const color = surface === "dark" ? entry.darkColor ?? entry.color : entry.color;

  if (entry.icon) {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill={color}
        aria-hidden="true"
        className="shrink-0"
      >
        <path d={entry.icon.path} />
      </svg>
    );
  }

  switch (entry.kind) {
    case "azure":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" className="shrink-0">
          <path d="M13.5 3L5.2 19h5.3l4.6-9.2L18.8 19H21L13.5 3z" fill={color} />
          <path d="M8.6 15.2l-1.9 3.8H16l-1.6-3.8H8.6z" fill={color} fillOpacity="0.6" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" className="shrink-0">
          <path d="M4 15.5c4.5 3.3 11.5 3.3 16 0" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M17.5 14.3l2.6 1.2-1.4 2.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="12" y="12.5" textAnchor="middle" fill={surface === "dark" ? "#F8FAFC" : "#0F172A"} fontSize="8" fontWeight="800" fontFamily="sans-serif">aws</text>
        </svg>
      );
    case "dbt":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" className="shrink-0">
          <path d="M6 12l6-6 6 6-6 6-6-6z" stroke={color} strokeWidth="2.2" />
          <circle cx="12" cy="12" r="2.6" fill={color} />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="12" cy="12" r="7.5" stroke={color} strokeWidth="2.1" strokeDasharray="5 3" />
          <circle cx="12" cy="12" r="3" fill={color} />
        </svg>
      );
    case "delta":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" className="shrink-0">
          <path d="M12 4l8 15H4L12 4z" stroke={color} strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M12 10l3.8 7H8.2L12 10z" fill={color} fillOpacity="0.65" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" className="shrink-0">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke={color} strokeWidth="1.9" />
          <path d="M5 6.5v11c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-11" stroke={color} strokeWidth="1.9" />
        </svg>
      );
    case "powerbi":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" className="shrink-0">
          <rect x="4" y="12" width="4" height="8" rx="1" fill={color} fillOpacity="0.65" />
          <rect x="10" y="8" width="4" height="12" rx="1" fill={color} fillOpacity="0.85" />
          <rect x="16" y="4" width="4" height="16" rx="1" fill={color} />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden="true" className="shrink-0">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill={color} />
          <path d="M7.5 10.2v6.3M7.5 7.4v.1M11.3 16.5v-3.6c0-1.6 1-2.5 2.4-2.5s2.1.9 2.1 2.5v3.6M11.3 10.2v6.3" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "hashgraph":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="12" cy="12" r="9" fill={color} />
          <path d="M8.5 7v10M15.5 7v10M8.5 10.5h7M8.5 13.5h7" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function TechBadge({
  name,
  surface = "light",
  className,
}: {
  name: string;
  surface?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-all duration-200 hover:-translate-y-0.5",
        surface === "light"
          ? "border-slate-200 bg-white text-slate-800 shadow-sm hover:border-blue-400 hover:shadow-md"
          : "border-white/18 bg-white/10 text-white backdrop-blur-md hover:border-sky-300/60 hover:bg-white/18",
        className
      )}
    >
      <span className="transition-transform duration-200 group-hover:scale-110">
        <BrandGlyph name={name} size={15} surface={surface} />
      </span>
      <span>{name}</span>
    </span>
  );
}
