export interface ContactLink {
  id: "email" | "linkedin" | "github" | "cv";
  label: string;
  handle: string;
  /**
   * Leave as null until a real public URL, email address, or file path is ready.
   * When null, the UI renders an honest, non-clickable "not published yet" state
   * instead of a placeholder link pretending to work.
   */
  href: string | null;
  note: string;
}

export interface ChapterMeta {
  id: string;
  number: string;
  label: string;
  shortLabel: string;
}

export interface JourneyEntry {
  id: string;
  year: string;
  period: string;
  organization: string;
  role: string;
  track: string;
  summary: string;
  focusAreas: string[];
  technologies: string[];
  relatedProjectIds: string[];
}

export type LabDomainId = "ai-llms" | "data-engineering" | "machine-learning" | "cloud-mlops";

export interface LabDomain {
  id: LabDomainId;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  technologies: string[];
  capabilities: string[];
  relatedProjectIds: string[];
  accentHue: "blue" | "ice" | "lavender" | "silver";
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  domainIds: LabDomainId[];
  summary: string;
  stack: string[];
  diagramType: "copilot" | "lakehouse" | "recruitment" | "tactics" | "flight";
  confidentialityNote?: string;
  problem: string;
  architecture: {
    overview: string;
    layers: { name: string; detail: string }[];
  };
  technicalDecisions: { decision: string; rationale: string }[];
  implementation: string[];
  outcomes: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  domain: string;
  focus: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  proficiencyNote: string;
  bars: number; // visual rhythm 1-5
}

export const SITE_CONFIG = {
  concept: "BEYOND THE INTERFACE",
  name: "Zahra Zellazi",
  monogram: "ZZ",
  role: "AI & Data Engineer",
  coreMessage: "From data to intelligence. From ideas to systems.",
  location: "Tunisia",
  availability: "Open to AI & Data Engineering opportunities",
  education: {
    degree: "National Engineering Degree in Information Technology",
    specialization: "Data Science & Artificial Intelligence",
    institution: "ESPRIT",
    years: "2021–2026",
    grade: "18.5 / 20",
    distinction: "Excellent Honours",
  },
  seo: {
    title: "Zahra Zellazi — Beyond the Interface | AI & Data Engineer",
    description:
      "Immersive portfolio of Zahra Zellazi, an AI & Data Engineer specializing in LLM systems, data lakehouses, machine learning, and reliable intelligent engineering.",
    siteUrl: null as string | null, // Set to your deployed domain (e.g. "https://zahrazellazi.dev") before publishing
  },
};

export const CHAPTERS: ChapterMeta[] = [
  { id: "entrance", number: "00", label: "The Entrance", shortLabel: "Entrance" },
  { id: "engineer", number: "01", label: "The Engineer", shortLabel: "Engineer" },
  { id: "journey", number: "02", label: "The Journey", shortLabel: "Journey" },
  { id: "lab", number: "03", label: "The Engineering Lab", shortLabel: "Lab" },
  { id: "work", number: "04", label: "Selected Work", shortLabel: "Work" },
  { id: "beyond", number: "05", label: "Beyond the Code", shortLabel: "Beyond" },
  { id: "connect", number: "06", label: "Let's Connect", shortLabel: "Connect" },
];

export const ENGINEER_PILLARS = [
  {
    index: "01",
    title: "Systems Thinking",
    body: "Moving beyond isolated notebooks to design cohesive pipelines where ingestion, modeling, evaluation, and user experience reinforce one another.",
  },
  {
    index: "02",
    title: "Reliability Over Hype",
    body: "Treating determinism, structured outputs, error handling, and reproducible evaluation as first-class engineering constraints—especially with LLMs.",
  },
  {
    index: "03",
    title: "Research to Product",
    body: "Bridging applied machine learning and practical software architecture so promising ideas remain legible, testable, and maintainable.",
  },
];

export const JOURNEY: JourneyEntry[] = [
  {
    id: "steg",
    year: "2022",
    period: "2022",
    organization: "STEG",
    role: "Engineering Internship",
    track: "Foundational Exposure",
    summary:
      "Early immersion in a national energy utility environment, observing large-scale technical operations, structured engineering processes, and real-world infrastructure constraints.",
    focusAreas: [
      "Understanding industrial-scale operational workflows",
      "Technical documentation and structured problem analysis",
      "Building foundational engineering discipline",
    ],
    technologies: ["Engineering Workflows", "Systems Observation", "Documentation"],
    relatedProjectIds: [],
  },
  {
    id: "karriery",
    year: "2024",
    period: "JUN — AUG 2024",
    organization: "Karriery",
    role: "Full Stack Developer Intern",
    track: "Full Stack Development",
    summary:
      "Contributed to a MERN-based timesheet and HR web application, strengthening software architecture fundamentals, API design, and role-based access control.",
    focusAreas: [
      "End-to-end feature development across backend APIs and frontend views",
      "Role-based access control (RBAC) for HR and timesheet workflows",
      "Collaborative web engineering practices",
    ],
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "RBAC"],
    relatedProjectIds: [],
  },
  {
    id: "tunisair-handling",
    year: "2025",
    period: "JUL — SEP 2025",
    organization: "Tunisair Handling",
    role: "Data Science Intern",
    track: "Data Science & Predictive Modeling",
    summary:
      "Explored flight delay patterns in ground-handling operations using exploratory data analysis, classification, and regression modeling to frame operational risk.",
    focusAreas: [
      "Exploratory analysis of flight schedules and operational delay factors",
      "Binary and multi-level delay classification alongside duration regression",
      "Model evaluation and translating findings into interpretable signals",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "Classification", "Regression"],
    relatedProjectIds: ["flight-delay"],
  },
  {
    id: "littlebig-connection",
    year: "2026",
    period: "MAR — SEP 2026",
    organization: "LittleBig Connection (Mantu Group)",
    role: "Data & AI Engineer Intern",
    track: "Data & AI Engineering",
    summary:
      "Dual engineering focus across applied LLM systems and modern lakehouse architecture—advancing semantic CV matching reliability and designing incremental Azure data pipelines.",
    focusAreas: [
      "Applied AI workflows centered on Azure OpenAI, structured extraction, and semantic matching",
      "LLM evaluation design prioritizing consistency, reliability, and determinism",
      "Unified data lakehouse foundations with Azure Databricks, PySpark, dbt, and Delta Lake",
    ],
    technologies: [
      "Azure OpenAI",
      "GPT-4.1",
      "Azure Databricks",
      "PySpark",
      "SQL",
      "dbt",
      "Delta Lake",
      "MySQL",
      "MongoDB",
    ],
    relatedProjectIds: ["ai-sourcing-hub", "unified-lakehouse"],
  },
];

export const LAB_DOMAINS: LabDomain[] = [
  {
    id: "ai-llms",
    index: "01",
    title: "AI Engineering & LLMs",
    shortTitle: "AI & LLMs",
    tagline: "Structured, grounded, and evaluable generative systems.",
    description:
      "Designing LLM-powered applications that move past ad-hoc prompting toward schema-constrained extraction, semantic matching, retrieval-augmented generation, and repeatable evaluation.",
    technologies: [
      "Azure OpenAI",
      "GPT-4.1",
      "Llama 3",
      "LangChain",
      "Sentence Transformers",
      "FAISS",
      "RAG",
      "OCR",
      "Hugging Face",
    ],
    capabilities: [
      "Semantic matching & dense retrieval",
      "Schema-enforced structured extraction",
      "LLM evaluation, determinism & reliability",
      "Retrieval-augmented generation (RAG) pipelines",
      "Multi-stage parsing & context orchestration",
    ],
    relatedProjectIds: ["ai-sourcing-hub", "ai-recruitment"],
    accentHue: "blue",
  },
  {
    id: "data-engineering",
    index: "02",
    title: "Data Engineering",
    shortTitle: "Data Eng.",
    tagline: "Reliable lakehouse foundations beneath every intelligent system.",
    description:
      "Building unified, layered pipelines that reconcile relational and document sources into analytics- and AI-ready Delta tables with clear transformation lineage.",
    technologies: [
      "Azure Databricks",
      "PySpark",
      "SQL",
      "dbt",
      "Delta Lake",
      "MySQL",
      "MongoDB",
    ],
    capabilities: [
      "Multi-source relational & NoSQL ingestion",
      "Medallion lakehouse architecture (Bronze / Silver / Gold)",
      "Incremental loading & idempotent transformations",
      "Analytics modeling & testing with dbt",
      "Distributed batch processing in PySpark",
    ],
    relatedProjectIds: ["unified-lakehouse", "flight-delay"],
    accentHue: "ice",
  },
  {
    id: "machine-learning",
    index: "03",
    title: "Machine Learning",
    shortTitle: "ML & Vision",
    tagline: "From tabular forecasting to NLP and video understanding.",
    description:
      "Applying classical statistical learning, deep learning, NLP embeddings, and computer vision models across structured datasets, text, images, and sports video streams.",
    technologies: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "YOLOv8",
      "OpenCV",
      "Transformers",
      "Pandas",
    ],
    capabilities: [
      "Classification & regression modeling",
      "Exploratory data analysis & feature engineering",
      "NLP embeddings & semantic similarity",
      "Object detection & automated video tagging",
      "Anomaly detection & model diagnostics",
    ],
    relatedProjectIds: ["flight-delay", "tacticsense", "ai-recruitment"],
    accentHue: "lavender",
  },
  {
    id: "cloud-mlops",
    index: "04",
    title: "Cloud & MLOps",
    shortTitle: "Cloud & MLOps",
    tagline: "Operational rigor that keeps systems reproducible and deployable.",
    description:
      "Packaging services, tracking experiments, orchestrating pipelines, and grounding architectures in cloud fundamentals so models remain maintainable beyond prototyping.",
    technologies: [
      "Azure",
      "AWS Foundations",
      "Docker",
      "Kubernetes",
      "MLflow",
      "Prefect",
      "Git",
      "REST APIs",
    ],
    capabilities: [
      "Cloud architecture fundamentals (Azure & AWS)",
      "Containerized service packaging",
      "Workflow orchestration & scheduling",
      "Experiment tracking & version discipline",
      "CI/CD mindset & clean modular codebases",
    ],
    relatedProjectIds: ["ai-sourcing-hub", "unified-lakehouse"],
    accentHue: "silver",
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "ai-sourcing-hub",
    index: "01",
    title: "AI Sourcing Hub Copilot / CV Matcher",
    subtitle: "Deterministic semantic matching & structured extraction with Azure OpenAI",
    category: "Applied AI · LLM Engineering",
    year: "2026",
    domainIds: ["ai-llms", "cloud-mlops"],
    summary:
      "An applied LLM workflow designed to evaluate candidate-to-brief alignment beyond brittle keyword overlap, focusing on structured extraction, semantic reasoning, and reproducible scoring behavior.",
    stack: ["Azure OpenAI", "GPT-4.1", "Semantic Matching", "Structured Extraction", "LLM Evaluation"],
    diagramType: "copilot",
    confidentialityNote:
      "Public summary only — proprietary prompts, datasets, internal schemas, and employer benchmarks are intentionally omitted.",
    problem:
      "Traditional keyword-based matching misses contextual equivalence between roles and profiles, while unconstrained LLM scoring introduces variance across identical runs—making results difficult to trust, debug, or compare consistently.",
    architecture: {
      overview:
        "A staged extraction-and-evaluation pipeline separates deterministic parsing from semantic assessment, keeping every intermediate artifact inspectable.",
      layers: [
        {
          name: "Document & Brief Normalization",
          detail: "Converts heterogeneous CV and mission-brief inputs into clean, structured representations with explicit required fields.",
        },
        {
          name: "Structured Extraction (GPT-4.1)",
          detail: "Uses constrained schemas to isolate competencies, experience domains, languages, and contextual evidence without free-form drift.",
        },
        {
          name: "Semantic Matching Layer",
          detail: "Evaluates conceptual alignment between extracted requirements and candidate evidence rather than relying solely on exact string overlap.",
        },
        {
          name: "Reliability & Evaluation Harness",
          detail: "Tests prompt variations, edge-case profiles, and repeated executions to measure stability, consistency, and failure modes.",
        },
      ],
    },
    technicalDecisions: [
      {
        decision: "Decoupling extraction from scoring",
        rationale:
          "Separating factual structuring from evaluative reasoning reduces cascading hallucinations and lets each stage be audited and tuned independently.",
      },
      {
        decision: "Prioritizing determinism over expressive prose",
        rationale:
          "Controlled generation settings and explicit rubric criteria help reduce run-to-run variance on repeated inputs.",
      },
      {
        decision: "Systematic test-set evaluation",
        rationale:
          "Evaluating across diverse archetypes—adjacent profiles, vocabulary mismatches, and off-topic cases—reveals blind spots that happy-path testing hides.",
      },
    ],
    implementation: [
      "Designed modular prompt templates and strict structured output schemas using Azure OpenAI (GPT-4.1).",
      "Built semantic alignment stages grounded in extracted evidence to improve traceability of matching explanations.",
      "Constructed repeatable evaluation workflows comparing variance, edge-case robustness, and rubric adherence across iterations.",
    ],
    outcomes: [
      "Established a clearer, auditable separation between structured extraction and matching logic.",
      "Improved engineering visibility into where and why LLM-driven matching behaves inconsistently.",
      "Created a disciplined foundation for iterating on prompts and scoring criteria without losing comparability.",
    ],
  },
  {
    id: "unified-lakehouse",
    index: "02",
    title: "Unified Data Lakehouse",
    subtitle: "Multi-source incremental lakehouse on Azure Databricks & Delta Lake",
    category: "Data Engineering · Cloud Lakehouse",
    year: "2026",
    domainIds: ["data-engineering", "cloud-mlops"],
    summary:
      "A unified lakehouse architecture consolidating relational and document-oriented operational sources into clean, layered Delta tables ready for analytics and downstream AI consumption.",
    stack: ["Azure Databricks", "PySpark", "SQL", "dbt", "MySQL", "MongoDB", "Delta Lake"],
    diagramType: "lakehouse",
    confidentialityNote:
      "Architecture described at a conceptual level to respect internal data models and employer confidentiality.",
    problem:
      "Operational data fragmented across relational databases (MySQL) and document stores (MongoDB) creates schema drift, duplicated transformation logic, and friction when analytics or AI teams need a single trustworthy view.",
    architecture: {
      overview:
        "A layered medallion pattern unifies heterogeneous sources inside Azure Databricks with Delta Lake providing ACID reliability and dbt structuring analytics-ready models.",
      layers: [
        {
          name: "Heterogeneous Source Connectors",
          detail: "Ingests structured relational entities from MySQL alongside semi-structured JSON-like documents from MongoDB.",
        },
        {
          name: "Bronze — Raw Lakehouse Layer",
          detail: "Persists traceable, append-oriented raw records in Delta Lake to preserve historical state and enable replay.",
        },
        {
          name: "Silver — Conformed PySpark Layer",
          detail: "Standardizes schemas, flattens nested documents, deduplicates records, and applies incremental merge logic.",
        },
        {
          name: "Gold — dbt & SQL Serving Layer",
          detail: "Produces curated business-level marts and tested SQL models aligned with downstream reporting and AI workflows.",
        },
      ],
    },
    technicalDecisions: [
      {
        decision: "Delta Lake as the unifying storage format",
        rationale:
          "ACID transactions, schema evolution support, and time travel directly address the fragility of reconciling relational and document sources.",
      },
      {
        decision: "Splitting PySpark ingestion from dbt modeling",
        rationale:
          "PySpark excels at distributed ingestion and nested document handling, while dbt brings versioned, testable SQL ergonomics to analytical transformations.",
      },
      {
        decision: "Incremental processing patterns",
        rationale:
          "Designing pipelines for incremental updates keeps reprocessing controllable and reduces unnecessary compute overhead as data grows.",
      },
    ],
    implementation: [
      "Built PySpark ingestion and normalization pipelines across MySQL and MongoDB sources on Azure Databricks.",
      "Implemented layered Delta Lake storage separating raw fidelity from conformed and analytics-ready tables.",
      "Authored modular SQL transformation models managed through dbt with clear lineage and data quality checks.",
    ],
    outcomes: [
      "Consolidated relational and document data under a single coherent lakehouse pattern.",
      "Improved maintainability through clear separation of raw ingestion, standardization, and serving models.",
      "Prepared clean, reusable data foundations capable of supporting both BI reporting and future AI pipelines.",
    ],
  },
  {
    id: "ai-recruitment",
    index: "03",
    title: "AI Recruitment Platform",
    subtitle: "End-to-end prototype combining OCR, dense retrieval, RAG & computer vision",
    category: "NLP · RAG · Computer Vision",
    year: "2025",
    domainIds: ["ai-llms", "machine-learning"],
    summary:
      "A multi-modal recruitment assistant prototype linking document parsing, semantic vector search, retrieval-augmented generation with Llama 3, and vision-based candidate analysis components.",
    stack: ["OCR", "Sentence Transformers", "FAISS", "RAG", "Llama 3", "YOLOv8"],
    diagramType: "recruitment",
    problem:
      "Screening and interview preparation span unstructured documents, semantic context, and visual cues—normally split across disconnected tools that require repetitive manual review.",
    architecture: {
      overview:
        "A modular multi-modal pipeline ingests unstructured resumes, indexes semantic representations for retrieval, grounds Llama 3 generation via RAG, and explores visual detection with YOLOv8.",
      layers: [
        {
          name: "Document Extraction (OCR)",
          detail: "Extracts readable text from scanned or formatted PDFs and document images into normalized text segments.",
        },
        {
          name: "Embedding & Vector Index",
          detail: "Encodes profiles and role descriptions with Sentence Transformers and stores vectors inside FAISS for fast similarity search.",
        },
        {
          name: "RAG Orchestration (Llama 3)",
          detail: "Retrieves top relevant context chunks before prompting Llama 3 to generate grounded summaries and interview support prompts.",
        },
        {
          name: "Computer Vision Module (YOLOv8)",
          detail: "Explores object detection pipelines in parallel to prototype multimodal assessment workflows.",
        },
      ],
    },
    technicalDecisions: [
      {
        decision: "Dense embeddings with FAISS instead of pure lexical search",
        rationale:
          "Compact local vector indexing enables fast semantic similarity queries over Sentence Transformer representations with minimal infrastructure overhead.",
      },
      {
        decision: "Open-weights Llama 3 inside a RAG loop",
        rationale:
          "Grounding an open-weights model in retrieved document passages improves transparency and keeps prototyping flexible.",
      },
      {
        decision: "Modular subsystem boundaries",
        rationale:
          "Keeping OCR, retrieval, generation, and YOLOv8 vision isolated allows independent experimentation and clearer debugging.",
      },
    ],
    implementation: [
      "Integrated OCR preprocessing to extract text from heterogeneous CV layouts.",
      "Generated dense embeddings using Sentence Transformers and indexed them with FAISS for similarity retrieval.",
      "Connected retrieved context chunks to Llama 3 in a RAG workflow supporting structured Q&A and preparation.",
      "Prototyped a YOLOv8 computer vision pipeline as a complementary multimodal track.",
    ],
    outcomes: [
      "Demonstrated how OCR, vector search, local RAG, and computer vision can coexist in one modular architecture.",
      "Deepened hands-on understanding of retrieval quality, chunking trade-offs, and multi-modal integration challenges.",
      "Served as a strong engineering sandbox for bridging classical NLP/CV components with modern LLM pipelines.",
    ],
  },
  {
    id: "tacticsense",
    index: "04",
    title: "TacTicSense",
    subtitle: "Video analysis and automated tagging for tactical workflows",
    category: "Computer Vision · Video Analytics",
    year: "2025",
    domainIds: ["machine-learning"],
    summary:
      "A computer vision initiative focused on analyzing video footage and automating structured event/entity tagging to reduce manual review friction in tactical analysis.",
    stack: ["Computer Vision", "Video Analysis", "Automated Tagging", "Python", "OpenCV"],
    diagramType: "tactics",
    problem:
      "Manual tagging of long video recordings is slow, repetitive, and prone to inconsistency—limiting how quickly analysts can navigate key sequences and extract structured insight.",
    architecture: {
      overview:
        "A frame-level processing workflow breaks raw video into sampled sequences, extracts visual detections and temporal cues, and emits structured tags for review.",
      layers: [
        {
          name: "Video Ingestion & Frame Sampling",
          detail: "Loads recorded sequences and samples frames systematically to balance temporal coverage with compute efficiency.",
        },
        {
          name: "Visual Perception Pipeline",
          detail: "Processes frames using computer vision techniques to detect relevant visual patterns, entities, and regions of interest.",
        },
        {
          name: "Temporal Aggregation & Tagging",
          detail: "Groups frame-level observations across time windows to generate meaningful, reviewable sequence tags.",
        },
        {
          name: "Structured Output Interface",
          detail: "Exposes annotated timelines and tagged summaries so human analysts can jump directly to relevant moments.",
        },
      ],
    },
    technicalDecisions: [
      {
        decision: "Sampling strategy balanced against compute cost",
        rationale:
          "Processing every single raw frame is rarely necessary for high-level tagging; adaptive sampling speeds iteration while preserving key sequence transitions.",
      },
      {
        decision: "Human-in-the-loop framing",
        rationale:
          "Positioning automated tagging as analyst assistance rather than blind automation ensures tactical nuance stays verifiable.",
      },
    ],
    implementation: [
      "Built video ingestion and frame extraction pipelines for structured sequence inspection.",
      "Applied computer vision processing to identify visual signals across sequential footage.",
      "Structured automated tagging outputs to streamline navigation and downstream tactical review.",
    ],
    outcomes: [
      "Created a structured blueprint turning unstructured video streams into navigable, tagged segments.",
      "Strengthened practical experience with video processing pipelines, frame sampling trade-offs, and visual data preparation.",
    ],
  },
  {
    id: "flight-delay",
    index: "05",
    title: "Flight Delay Prediction",
    subtitle: "Classification, regression, and exploratory delay analysis",
    category: "Machine Learning · Data Science",
    year: "2025",
    domainIds: ["machine-learning", "data-engineering"],
    summary:
      "A data science study conducted in an airport ground-handling context, combining exploratory analysis with complementary classification and regression models to understand and predict flight delays.",
    stack: ["Python", "Scikit-learn", "Classification", "Regression", "EDA", "Pandas"],
    diagramType: "flight",
    confidentialityNote:
      "Presented without proprietary airline datasets, operational schedules, or confidential internal figures.",
    problem:
      "Flight delays cascade across ground-handling schedules, crew allocation, and gate turnover. Understanding both whether a delay is likely and how long it might last requires distinct modeling lenses.",
    architecture: {
      overview:
        "A two-track modeling pipeline transforms cleaned operational records into engineered temporal and contextual features feeding both classification and regression estimators.",
      layers: [
        {
          name: "Data Cleaning & Integration",
          detail: "Handles missing operational values, inconsistent timestamps, and categorical encoding across flight attributes.",
        },
        {
          name: "Exploratory Delay Analysis",
          detail: "Examines delay distributions, temporal seasonality, turnaround patterns, and influential contributing factors.",
        },
        {
          name: "Feature Engineering",
          detail: "Constructs calendar, route, and schedule-context features while carefully avoiding post-departure target leakage.",
        },
        {
          name: "Dual Modeling Track",
          detail: "Pairs classification (delay occurrence / severity) with regression (estimated delay duration) for complementary decision insight.",
        },
      ],
    },
    technicalDecisions: [
      {
        decision: "Combining classification and regression rather than choosing one",
        rationale:
          "Operational teams benefit both from early risk flags (classification) and magnitude estimates (regression) when planning ground resources.",
      },
      {
        decision: "Strict temporal feature hygiene",
        rationale:
          "Preventing data leakage from variables only known after departure ensures evaluation mirrors real pre-flight conditions.",
      },
      {
        decision: "Interpretable baseline-first experimentation",
        rationale:
          "Establishing clean baselines and analyzing error distributions clarifies which features genuinely drive delay behavior before adding complexity.",
      },
    ],
    implementation: [
      "Conducted thorough exploratory data analysis to characterize delay frequency, skew, and temporal dependencies.",
      "Engineered clean pre-flight features and split strategies guarding against leakage.",
      "Trained and compared supervised classification and regression pipelines to evaluate predictive behavior across delay regimes.",
    ],
    outcomes: [
      "Delivered a structured analytical framework for examining operational flight delays from both likelihood and duration angles.",
      "Highlighted key feature preparation and evaluation pitfalls inherent to skewed real-world transportation datasets.",
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "nvidia-nlp",
    title: "Building Transformer-Based Natural Language Processing Applications",
    issuer: "NVIDIA",
    domain: "NLP & Transformers",
    focus: "Attention architectures, transformer fine-tuning, and applied language understanding pipelines.",
  },
  {
    id: "nvidia-anomaly",
    title: "Applications of AI for Anomaly Detection",
    issuer: "NVIDIA",
    domain: "Applied AI & Monitoring",
    focus: "Statistical, machine learning, and deep learning techniques for surfacing anomalous patterns in complex data.",
  },
  {
    id: "aws-cloud",
    title: "AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    domain: "Cloud Architecture",
    focus: "Core cloud infrastructure concepts, compute, storage, security principles, and architectural fundamentals.",
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    name: "French",
    level: "Fluent / Academic & Professional",
    proficiencyNote: "Working and academic engineering language.",
    bars: 5,
  },
  {
    name: "English",
    level: "Professional Working",
    proficiencyNote: "Technical writing, research, and engineering collaboration.",
    bars: 4,
  },
  {
    name: "Portuguese",
    level: "A1 — Beginner",
    proficiencyNote: "Actively learning foundational vocabulary and conversation.",
    bars: 1,
  },
];

export const TECHNICAL_INTERESTS = [
  "LLM Evaluation & Determinism",
  "Retrieval-Augmented Architectures",
  "Modern Lakehouse Design",
  "Multimodal Computer Vision",
  "Human-Centered AI Systems",
  "Applied Research Translation",
];

/**
 * Contact links — intentionally null by default so no placeholder URLs masquerade
 * as working links. Populate with your real public details before deploying.
 */
export const CONTACT_LINKS: ContactLink[] = [
  {
    id: "email",
    label: "Email",
    handle: "Not configured yet",
    href: null,
    note: "Add your mailto: address in src/data/portfolio.ts",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Not configured yet",
    href: null,
    note: "Add your public LinkedIn profile URL in src/data/portfolio.ts",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "Not configured yet",
    href: null,
    note: "Add your public GitHub profile URL in src/data/portfolio.ts",
  },
  {
    id: "cv",
    label: "Curriculum Vitae",
    handle: "PDF not attached yet",
    href: null,
    note: "Place a public PDF in public/ and set href to /your-cv.pdf",
  },
];
