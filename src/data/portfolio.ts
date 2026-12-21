export const SITE_INFO = {
  name: "Zahra Zellazi",
  monogram: "ZZ",
  roleLine: "AI & Data Engineer | Machine Learning | LLM Engineering",
  headline: "Turning complex data into reliable, human-ready intelligence.",
  intro:
    "Final-year IT Engineering graduate specialized in Data Science & AI at ESPRIT (18.5/20, Excellent Honours). I build dependable LLM workflows, Azure data lakehouses, computer vision pipelines, and predictive ML systems — grounded in clear engineering judgment and honest evaluation.",
  disciplines: [
    "LLM Engineering & RAG",
    "Machine Learning",
    "Data Engineering",
    "Computer Vision",
  ],
  location: "Tunis, Tunisia",
  availability: "Open to AI, ML & Data Engineering roles",
  email: "zahrazellazi02@gmail.com",
  phone: "+216 58 128 366",
  phoneHref: "tel:+21658128366",
  linkedin: "https://www.linkedin.com/in/zellazi-zahra/",
  github: "https://github.com/ZahraZellazi",
  /**
   * Place the real CV PDF at /public/Zahra-Zellazi-CV.pdf and flip cvAvailable to true
   * when ready. Kept honestly marked pending so no button links to a missing file.
   */
  cvPath: "/Zahra-Zellazi-CV.pdf",
  cvAvailable: false,
  seo: {
    title: "Zahra Zellazi — AI & Data Engineer | Machine Learning & LLM Systems",
    description:
      "Complete professional portfolio of Zahra Zellazi: AI & Data Engineer specializing in LLM engineering, RAG, machine learning, computer vision, and Azure data lakehouses.",
    siteUrl: null as string | null,
  },
};

export const ABOUT_CONTENT = {
  lead: "I love the space where applied AI research meets real engineering craft.",
  paragraphs: [
    "Over the past five years at ESPRIT and across four internships in energy, software engineering, aviation, and enterprise AI, I have focused on building systems that stay reliable beyond the prototype. Whether designing schema-constrained LLM pipelines or uniting relational and document stores inside an Azure Databricks lakehouse, I care deeply about structure, evaluation, and clarity.",
    "My curiosity spans generative AI and agentic RAG, classical tabular modeling, computer vision, and the data foundations that make every intelligent product trustworthy. I enjoy collaborating closely with technical and business teams, asking concrete questions early, and translating messy real-world problems into clean, maintainable solutions.",
  ],
  strengths: [
    {
      emoji: "🧠",
      title: "Applied AI & Evaluation",
      description:
        "Designing structured LLM extraction, semantic matching, and RAG workflows tested against edge cases rather than happy-path prompts.",
      accent: "cobalt" as const,
    },
    {
      emoji: "🏗️",
      title: "Lakehouse Foundations",
      description:
        "Unifying MySQL, MongoDB, and operational data with PySpark, Delta Lake, SQL, and dbt for analytics and AI readiness.",
      accent: "violet" as const,
    },
    {
      emoji: "🤝",
      title: "Collaborative Problem Solver",
      description:
        "Moving comfortably across notebooks, backend APIs, dashboards, and cross-functional reviews with honest communication.",
      accent: "coral" as const,
    },
  ],
};

export interface LanguageEntry {
  name: string;
  level: string;
  context: string;
}

export const LANGUAGES: LanguageEntry[] = [
  {
    name: "French",
    level: "Professional",
    context: "Academic engineering program and professional collaboration.",
  },
  {
    name: "English",
    level: "Professional (B2+)",
    context: "Technical writing, research literature, and international teamwork.",
  },
  {
    name: "Portuguese",
    level: "A1",
    context: "Foundational vocabulary and basic conversation.",
  },
];

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
