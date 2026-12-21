import * as THREE from "three";

/**
 * Generates crisp procedural HTML5 <canvas> textures for the Digital Atelier monitors
 * so every screen displays authentic AI & Data Engineering content instead of blank boxes.
 */
export function createCodeMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext("2d")!;

  // Editor background
  ctx.fillStyle = "#0b1224";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top tab bar
  ctx.fillStyle = "#111b36";
  ctx.fillRect(0, 0, canvas.width, 46);
  const dots = ["#fb7185", "#fbbf24", "#34d399"];
  dots.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(28 + i * 22, 23, 6, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  ctx.font = "600 18px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#7dd3fc";
  ctx.fillText("matcher_pipeline.py", 118, 29);
  ctx.fillStyle = "#64748b";
  ctx.fillText("lakehouse_silver.sql", 360, 29);

  // Sidebar
  ctx.fillStyle = "#080f1f";
  ctx.fillRect(0, 46, 56, canvas.height - 46);

  // Code lines
  const lines: [string, string][] = [
    ["# Structured CV Extraction & Evaluation Pipeline", "#64748b"],
    ["from azure.ai import OpenAIExtractor, SchemaValidator", "#c4b5fd"],
    ["from pyspark.sql import functions as F", "#7dd3fc"],
    ["", "#fff"],
    ["def evaluate_candidate(cv_doc, rfp_schema):", "#38bdf8"],
    ["    profile = extractor.parse(cv_doc, strict=True)", "#e2e8f0"],
    ["    validated = SchemaValidator.check(profile, rfp_schema)", "#e2e8f0"],
    ["    embeddings = embed_model.encode(validated.skills)", "#a7f3d0"],
    ["    matches = faiss_index.search(embeddings, top_k=8)", "#fde68a"],
    ["    return score_alignment(matches, deterministic=True)", "#fb923c"],
    ["", "#fff"],
    ["# Run consistency check across benchmark suite", "#64748b"],
    ["report = eval_harness.run(runs=5, temperature=0.0)", "#a3e635"],
  ];

  ctx.font = "500 20px ui-monospace, Menlo, monospace";
  lines.forEach(([text, color], idx) => {
    const y = 104 + idx * 32;
    ctx.fillStyle = "#334155";
    ctx.fillText(String(idx + 1).padStart(2, "0"), 18, y);
    ctx.fillStyle = color;
    ctx.fillText(text, 84, y);
  });

  // Bottom terminal strip
  ctx.fillStyle = "#070c18";
  ctx.fillRect(56, 482, canvas.width - 56, 94);
  ctx.fillStyle = "#38bdf8";
  ctx.fillRect(56, 482, canvas.width - 56, 2);
  ctx.font = "500 17px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#34d399";
  ctx.fillText("✓ schema_validation passed   ✓ determinism_check: stable", 84, 522);
  ctx.fillStyle = "#94a3b8";
  ctx.fillText("delta_merge :: silver.candidates synced via Azure Databricks", 84, 552);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createAnalyticsMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0a1122";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Header
  ctx.fillStyle = "#111b36";
  ctx.fillRect(0, 0, canvas.width, 52);
  ctx.font = "700 20px system-ui, sans-serif";
  ctx.fillStyle = "#f8fafc";
  ctx.fillText("AI & Data Systems Monitor", 32, 33);
  ctx.font = "600 15px ui-monospace, monospace";
  ctx.fillStyle = "#a3e635";
  ctx.fillText("● ONLINE", 890, 32);

  // Subtle chart grid
  ctx.strokeStyle = "rgba(148,163,184,0.14)";
  ctx.lineWidth = 1;
  for (let x = 60; x <= 620; x += 70) {
    ctx.beginPath();
    ctx.moveTo(x, 100);
    ctx.lineTo(x, 360);
    ctx.stroke();
  }
  for (let y = 100; y <= 360; y += 52) {
    ctx.beginPath();
    ctx.moveTo(60, y);
    ctx.lineTo(620, y);
    ctx.stroke();
  }

  // Cyan learning curve
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(60, 328);
  ctx.bezierCurveTo(180, 300, 260, 200, 360, 178);
  ctx.bezierCurveTo(460, 156, 520, 128, 620, 118);
  ctx.stroke();

  // Violet validation curve
  ctx.strokeStyle = "#a78bfa";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(60, 344);
  ctx.bezierCurveTo(190, 310, 290, 232, 390, 206);
  ctx.bezierCurveTo(490, 182, 540, 156, 620, 146);
  ctx.stroke();

  // Right side bars
  const bars = [
    { label: "LLM", h: 170, c: "#38bdf8" },
    { label: "RAG", h: 145, c: "#a78bfa" },
    { label: "DATA", h: 195, c: "#22d3ee" },
    { label: "CV", h: 132, c: "#fb923c" },
    { label: "ML", h: 162, c: "#a3e635" },
  ];
  bars.forEach((b, i) => {
    const x = 690 + i * 56;
    ctx.fillStyle = b.c;
    ctx.fillRect(x, 340 - b.h, 34, b.h);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 13px ui-monospace, monospace";
    ctx.fillText(b.label, x, 366);
  });

  // Bottom medallion pipeline diagram
  const stages = [
    { title: "BRONZE", sub: "MySQL · MongoDB", c: "#fb923c" },
    { title: "SILVER", sub: "PySpark · Delta", c: "#38bdf8" },
    { title: "GOLD", sub: "dbt · Analytics", c: "#a3e635" },
  ];
  stages.forEach((s, i) => {
    const x = 60 + i * 310;
    ctx.strokeStyle = s.c;
    ctx.lineWidth = 3;
    ctx.fillStyle = "rgba(17,27,54,0.9)";
    ctx.fillRect(x, 422, 260, 108);
    ctx.strokeRect(x, 422, 260, 108);
    ctx.fillStyle = s.c;
    ctx.font = "700 22px ui-monospace, monospace";
    ctx.fillText(s.title, x + 22, 468);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "500 17px system-ui, sans-serif";
    ctx.fillText(s.sub, x + 22, 502);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#091020";
  ctx.fillRect(0, 0, 640, 400);

  ctx.fillStyle = "#162447";
  ctx.fillRect(0, 0, 640, 38);
  ctx.font = "700 15px ui-monospace, monospace";
  ctx.fillStyle = "#c4b5fd";
  ctx.fillText("neural_embeddings // faiss-rag", 20, 24);

  // Connected neural graph
  const nodes = [
    [90, 140], [90, 220], [90, 300],
    [250, 110], [250, 185], [250, 255], [250, 330],
    [420, 160], [420, 270],
    [555, 215],
  ];
  ctx.strokeStyle = "rgba(56,189,248,0.38)";
  ctx.lineWidth = 2;
  nodes.forEach(([x1, y1], i) => {
    nodes.forEach(([x2, y2], j) => {
      if (x2 > x1 && x2 - x1 < 200 && (i + j) % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    });
  });
  nodes.forEach(([x, y], i) => {
    ctx.beginPath();
    ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.fillStyle = i < 3 ? "#38bdf8" : i < 7 ? "#a78bfa" : i < 9 ? "#fb923c" : "#a3e635";
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createWallBoardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#091225";
  ctx.fillRect(0, 0, 1024, 384);
  ctx.strokeStyle = "rgba(56,189,248,0.28)";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 1008, 368);

  ctx.font = "700 40px system-ui, sans-serif";
  ctx.fillStyle = "#f8fafc";
  ctx.fillText("FROM DATA TO INTELLIGENCE", 56, 98);

  ctx.font = "500 22px ui-monospace, monospace";
  ctx.fillStyle = "#7dd3fc";
  ctx.fillText("INGEST  →  TRANSFORM  →  MODEL  →  EVALUATE  →  SHIP", 56, 154);

  const pills = [
    { t: "LLMs & RAG", c: "#38bdf8" },
    { t: "AZURE LAKEHOUSE", c: "#a78bfa" },
    { t: "COMPUTER VISION", c: "#fb923c" },
    { t: "ML & ANALYTICS", c: "#a3e635" },
  ];
  pills.forEach((p, i) => {
    const x = 56 + i * 234;
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(x, 224, 212, 86);
    ctx.fillStyle = p.c;
    ctx.fillRect(x, 224, 212, 6);
    ctx.font = "700 18px ui-monospace, monospace";
    ctx.fillStyle = "#f1f5f9";
    ctx.fillText(p.t, x + 16, 278);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
