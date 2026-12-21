export interface ExperienceTrack {
  id: string;
  label: string;
  title: string;
  purpose: string;
  responsibilities: string[];
  approach: string;
  technologies: string[];
  outcomes: string[];
  confidentialityNote?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  group?: string;
  badge: string;
  badgeGradient: string;
  role: string;
  period: string;
  type: string;
  location?: string;
  summary: string;
  tracks?: ExperienceTrack[];
  responsibilities?: string[];
  technologies?: string[];
  outcomes?: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "littlebig-connection",
    company: "LittleBig Connection",
    group: "Mantu Group",
    badge: "LB",
    badgeGradient: "from-[#2563EB] to-[#7C3AED]",
    role: "Data & AI Engineer Intern / End-of-Studies Project",
    period: "March 2026 – September 2026",
    type: "End-of-Studies Internship (PFE)",
    summary:
      "Dual-track engineering internship combining production-oriented generative AI engineering with modern Azure lakehouse architecture.",
    tracks: [
      {
        id: "lbc-ai-track",
        label: "Track 1",
        title: "AI Sourcing Hub Copilot / CV Matcher",
        purpose:
          "Improve candidate-to-RFP semantic matching reliability, structured parsing consistency, and evaluation rigor beyond brittle keyword search.",
        responsibilities: [
          "Worked on CV, RFP, and job-description parsing with structured information extraction.",
          "Engineered JSON-schema-constrained outputs and modular prompts using Azure OpenAI (GPT-4.1 and GPT-4.1 mini).",
          "Explored semantic retrieval and matching workflows using Azure Cognitive Search.",
          "Built LLM evaluation and benchmarking pipelines focused on reliability, consistency, and determinism.",
          "Prototyped agentic RAG workflows orchestrated with LangChain.",
        ],
        approach:
          "Separated factual document extraction from evaluative scoring so every intermediate artifact could be validated, benchmarked on edge-case profiles, and improved independently for determinism and parsing speed.",
        technologies: [
          "Azure OpenAI",
          "GPT-4.1",
          "GPT-4.1 mini",
          "Azure Cognitive Search",
          "LangChain",
          "Agentic RAG",
          "JSON Schema",
          "Prompt Engineering",
          "LLM Evaluation",
        ],
        outcomes: [
          "Established repeatable evaluation workflows tracking determinism, RFP matching quality, and parsing efficiency.",
          "Delivered cleaner, schema-bound extraction separating structured parsing from downstream reasoning.",
          "Public summary intentionally omits internal client data, prompts, proprietary schemas, and confidential benchmark values.",
        ],
        confidentialityNote:
          "Internal client data, credentials, proprietary prompts, and employer-confidential benchmark details are excluded.",
      },
      {
        id: "lbc-data-track",
        label: "Track 2",
        title: "Unified Data Lakehouse",
        purpose:
          "Consolidate heterogeneous operational sources into a clean, layered Azure lakehouse ready for analytics and downstream AI consumption.",
        responsibilities: [
          "Designed incremental ingestion flows combining relational (MySQL) and document (MongoDB) data sources.",
          "Implemented distributed transformations in PySpark and Delta Lake on Azure Databricks.",
          "Structured SQL analytics models with dbt to maintain clear lineage and testability.",
          "Contributed to pipeline orchestration and processing optimization across layered tables.",
        ],
        approach:
          "Followed a medallion architecture pattern separating raw ingestion (Bronze), conformed PySpark standardization (Silver), and curated dbt SQL marts (Gold) with incremental loading to keep reprocessing efficient.",
        technologies: [
          "Azure Databricks",
          "PySpark",
          "Delta Lake",
          "SQL",
          "dbt",
          "MySQL",
          "MongoDB",
        ],
        outcomes: [
          "Unified relational and document operational sources under one maintainable lakehouse structure.",
          "Improved transformation clarity through decoupled PySpark ingestion and dbt SQL modeling.",
          "Prepared clean, reusable data foundations aligned with analytics and future AI use cases.",
        ],
        confidentialityNote:
          "Internal table schemas, operational volumes, and proprietary architecture details are intentionally omitted.",
      },
    ],
  },
  {
    id: "tunisair-handling",
    company: "Tunisair Handling",
    badge: "TH",
    badgeGradient: "from-[#F97316] to-[#FB7185]",
    role: "Data Science Intern",
    period: "July 2025 – September 2025",
    type: "Engineering Internship",
    summary:
      "Applied predictive analytics to airport ground-handling operations to anticipate flight delays, estimate delay duration, and classify delay causes.",
    responsibilities: [
      "Analyzed historical flight operations data to understand delay distributions and turnaround patterns.",
      "Built binary delay classification, flight-duration regression, and multiclass prediction of delay causes.",
      "Addressed class imbalance using SMOTE and compared tree-based models including Random Forest and XGBoost.",
      "Integrated structured data with PostgreSQL, exposed predictions through Flask, and built Power BI dashboards for operational insight.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "XGBoost",
      "SMOTE",
      "PostgreSQL",
      "Flask",
      "Power BI",
    ],
    outcomes: [
      "Supported flight-operations planning by framing delays across risk (classification), duration (regression), and root-cause (multiclass) views.",
      "Connected data science modeling directly to an interpretable Power BI dashboard and Flask service.",
    ],
  },
  {
    id: "karriery",
    company: "Karriery",
    badge: "KR",
    badgeGradient: "from-[#7C3AED] to-[#2563EB]",
    role: "Full Stack Developer Intern",
    period: "June 2024 – August 2024",
    type: "Summer Internship",
    summary:
      "Contributed to a full-stack HR and timesheet management web application built with the MERN stack.",
    responsibilities: [
      "Developed frontend and backend features for HR workflows and timesheet management.",
      "Implemented role-based access control (RBAC) supporting distinct user permissions.",
      "Built RESTful endpoints and data persistence flows across MongoDB, Express, React, and Node.js.",
    ],
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "RBAC"],
    outcomes: [
      "Strengthened software architecture, API design, and role-based security fundamentals on a collaborative web application.",
    ],
  },
  {
    id: "steg",
    company: "STEG",
    group: "Société Tunisienne de l'Électricité et du Gaz",
    badge: "ST",
    badgeGradient: "from-[#0EA5E9] to-[#1D4ED8]",
    role: "Intern",
    period: "July 2022 – August 2022",
    type: "Observation Internship",
    summary:
      "Early-stage summer internship observing technical operations and engineering workflows inside Tunisia's national electricity and gas utility.",
    responsibilities: [
      "No specific technical deliverables are claimed here beyond the verified July–August 2022 internship entry; additional details can be added directly from the CV.",
    ],
    technologies: [],
    outcomes: [
      "Gained early exposure to an established national engineering organization and structured industrial environments.",
    ],
  },
];
