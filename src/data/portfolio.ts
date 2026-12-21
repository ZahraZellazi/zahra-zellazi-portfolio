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
  contribution: string[];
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

/**
 * PENDING CONFIDENTIALITY REVIEW (NOT PUBLISHED IN UI):
 * Previously documented LittleBig Connection internship benchmarks kept out of
 * public rendering until employer confidentiality approval is confirmed:
 * - CV Matcher determinism: 89.0% -> 97.5%
 * - RFP evaluation: 85.4% -> 92.9%
 * - Parsing latency: 22.84s -> 11.46s
 */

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
      "An applied LLM system evaluating candidate-to-brief alignment beyond brittle keyword overlap, engineered for structured extraction, semantic reasoning, lower parsing latency, and repeatable outputs.",
    stack: ["Azure OpenAI", "GPT-4.1", "Semantic Matching", "Structured Extraction", "LLM Evaluation"],
    diagramType: "copilot",
    confidentialityNote:
      "Public conceptual summary — proprietary prompts, datasets, internal schemas, and benchmark figures remain withheld pending confidentiality approval.",
    problem:
      "Keyword-based matching misses contextual equivalence between candidate profiles and mission briefs (for example, adjacent technologies or bilingual vocabulary), while unconstrained LLM scoring produces run-to-run variance and slow document parsing—reducing trust in production workflows.",
    contribution: [
      "Redesigned the extraction and matching workflow to separate schema-bound parsing from semantic evaluation.",
      "Built structured evaluation routines spanning edge-case profiles to track determinism, alignment quality, and parsing latency.",
      "Refined prompt structure and orchestration steps on Azure OpenAI (GPT-4.1) to make outputs more consistent, traceable, and faster to process.",
    ],
    architecture: {
      overview:
        "A staged extraction-and-evaluation pipeline separates deterministic parsing from semantic assessment so every intermediate artifact stays inspectable and independently testable.",
      layers: [
        {
          name: "Document & Brief Normalization",
          detail: "Transforms heterogeneous CV and mission-brief inputs into clean, normalized structures with explicit required fields.",
        },
        {
          name: "Structured Extraction (GPT-4.1)",
          detail: "Uses constrained schemas to isolate competencies, experience domains, languages, and supporting evidence without free-form drift.",
        },
        {
          name: "Semantic Matching Layer",
          detail: "Evaluates conceptual alignment between extracted requirements and candidate evidence rather than relying solely on exact string overlap.",
        },
        {
          name: "Reliability & Evaluation Harness",
          detail: "Runs repeated executions and diverse edge-case profiles to catch variance, regressions, and vocabulary traps before shipping changes.",
        },
      ],
    },
    technicalDecisions: [
      {
        decision: "Decoupling factual extraction from evaluative scoring",
        rationale:
          "Separating structured parsing from matching logic prevents cascading errors and allows extraction accuracy, latency, and rubric calibration to be improved independently.",
      },
      {
        decision: "Prioritizing determinism over expressive prose",
        rationale:
          "Tight output schemas and explicit evaluation criteria noticeably reduce run-to-run variance on identical inputs.",
      },
      {
        decision: "Adversarial and edge-case evaluation sets",
        rationale:
          "Testing adjacent roles, dense jargon, keyword traps, and off-topic CVs surfaces blind spots that simple happy-path checks miss.",
      },
    ],
    implementation: [
      "Authored modular prompt templates and strict structured output schemas on Azure OpenAI (GPT-4.1).",
      "Streamlined parsing and extraction steps to eliminate redundant processing overhead.",
      "Built repeatable evaluation runs comparing determinism, matching rubric adherence, and latency across iterations.",
    ],
    outcomes: [
      "Achieved measurably higher run-to-run determinism across repeated CV-matching executions (exact internal benchmark withheld pending confidentiality review).",
      "Strengthened requirement-matching quality on RFP-style evaluations and reduced document parsing latency through streamlined extraction steps.",
      "Lesson learned: in production LLM engineering, evaluation discipline and schema design drive reliability far more than prompt wording tweaks alone.",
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
      "A unified lakehouse architecture consolidating relational (MySQL) and document (MongoDB) operational sources into clean, layered Delta tables ready for analytics and downstream AI workloads.",
    stack: ["Azure Databricks", "PySpark", "SQL", "dbt", "MySQL", "MongoDB", "Delta Lake"],
    diagramType: "lakehouse",
    confidentialityNote:
      "Conceptual architecture summary — internal schemas, table names, and operational volumes are intentionally omitted.",
    problem:
      "Operational data split across relational databases (MySQL) and semi-structured document stores (MongoDB) creates schema drift, duplicated logic, and high friction whenever analytics or AI teams need a single consistent view.",
    contribution: [
      "Designed and implemented incremental ingestion flows bridging relational and NoSQL sources into Azure Databricks.",
      "Structured layered Delta Lake tables separating raw historical retention from conformed, analytics-ready datasets.",
      "Built modular SQL transformation models in dbt to standardize business logic and document data lineage.",
    ],
    architecture: {
      overview:
        "A medallion lakehouse pattern unifies heterogeneous sources inside Azure Databricks, combining Delta Lake ACID reliability with PySpark distributed processing and dbt SQL modeling.",
      layers: [
        {
          name: "Heterogeneous Source Connectors",
          detail: "Ingests structured relational entities from MySQL alongside nested, semi-structured documents from MongoDB.",
        },
        {
          name: "Bronze — Raw Lakehouse Layer",
          detail: "Persists traceable raw records in Delta Lake to preserve historical state and enable safe reprocessing.",
        },
        {
          name: "Silver — Conformed PySpark Layer",
          detail: "Normalizes schemas, flattens nested documents, deduplicates records, and applies incremental merge logic.",
        },
        {
          name: "Gold — dbt & SQL Serving Layer",
          detail: "Produces curated, tested analytical models aligned with downstream reporting and AI consumption.",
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
          "PySpark handles distributed ingestion and nested document normalization well, while dbt brings versioned, testable SQL ergonomics to serving models.",
      },
      {
        decision: "Incremental and idempotent pipeline design",
        rationale:
          "Designing for incremental updates keeps reprocessing controllable and prevents duplicate state during retries.",
      },
    ],
    implementation: [
      "Implemented PySpark pipelines ingesting and flattening MySQL and MongoDB sources on Azure Databricks.",
      "Modeled Bronze, Silver, and Gold Delta tables enforcing clear ownership between raw capture and business transformations.",
      "Created reusable dbt SQL models with explicit lineage and data-quality checks.",
    ],
    outcomes: [
      "Unified relational and document operational sources under one maintainable, auditable medallion pattern.",
      "Eliminated ad-hoc cross-source joining by delivering conformed, reusable Delta tables ready for BI and future AI pipelines.",
      "Lesson learned: clear contract boundaries between PySpark ingestion and dbt modeling dramatically simplify debugging and schema changes.",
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
      "A multi-modal recruitment assistant prototype connecting OCR document parsing, dense semantic retrieval with FAISS, grounded generation using Llama 3 RAG, and a YOLOv8 computer vision track.",
    stack: ["OCR", "Sentence Transformers", "FAISS", "RAG", "Llama 3", "YOLOv8"],
    diagramType: "recruitment",
    problem:
      "Candidate screening and interview preparation span unstructured resumes, semantic role context, and visual inputs—typically fragmented across disconnected tools that slow down consistent review.",
    contribution: [
      "Built the document ingestion path using OCR to extract clean text from formatted and scanned CV files.",
      "Implemented dense embedding generation and local vector search using Sentence Transformers and FAISS.",
      "Integrated retrieved context chunks into a Llama 3 RAG workflow and prototyped the companion YOLOv8 computer vision module.",
    ],
    architecture: {
      overview:
        "A modular multi-modal architecture parses unstructured resumes, indexes semantic representations for retrieval, grounds Llama 3 outputs via RAG, and isolates visual detection in a parallel module.",
      layers: [
        {
          name: "Document Extraction (OCR)",
          detail: "Extracts usable text from heterogeneous PDFs and document images into normalized text segments.",
        },
        {
          name: "Embedding & Vector Index",
          detail: "Encodes profiles and job requirements with Sentence Transformers and indexes dense vectors in FAISS for fast similarity lookup.",
        },
        {
          name: "RAG Orchestration (Llama 3)",
          detail: "Retrieves top relevant passages before prompting Llama 3 to produce grounded summaries and interview support prompts.",
        },
        {
          name: "Computer Vision Module (YOLOv8)",
          detail: "Runs object detection independently to explore multimodal assessment workflows.",
        },
      ],
    },
    technicalDecisions: [
      {
        decision: "Dense embeddings with FAISS instead of pure keyword matching",
        rationale:
          "Local vector indexing supports fast semantic similarity queries across paraphrased skills and roles with minimal infrastructure overhead.",
      },
      {
        decision: "Open-weights Llama 3 inside a grounded RAG loop",
        rationale:
          "Supplying retrieved source context keeps generation transparent, inspectable, and adaptable for local experimentation.",
      },
      {
        decision: "Clear subsystem isolation",
        rationale:
          "Decoupling OCR, retrieval, RAG generation, and YOLOv8 vision enables independent evaluation and safer iteration.",
      },
    ],
    implementation: [
      "Integrated OCR preprocessing to handle diverse CV layouts before chunking and normalization.",
      "Generated dense embeddings with Sentence Transformers and stored them in a FAISS similarity index.",
      "Connected retrieval outputs to Llama 3 prompts for grounded Q&A and structured interview support.",
      "Prototyped a parallel YOLOv8 detection track to evaluate multimodal integration requirements.",
    ],
    outcomes: [
      "Delivered a functional end-to-end prototype unifying OCR, semantic retrieval, local RAG, and computer vision in one modular codebase.",
      "Demonstrated clear traceability from generated responses back to retrieved CV fragments.",
      "Lesson learned: upstream OCR cleanliness and chunking boundaries have more impact on RAG quality than swapping downstream language models.",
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
      "A computer vision initiative automating frame sampling, visual detection, and structured sequence tagging so analysts can navigate long tactical recordings more efficiently.",
    stack: ["Computer Vision", "Video Analysis", "Automated Tagging", "Python", "OpenCV"],
    diagramType: "tactics",
    problem:
      "Manually tagging long video footage is time-consuming, repetitive, and inconsistent—slowing down how quickly analysts locate key events and review tactical sequences.",
    contribution: [
      "Built the video ingestion and frame-sampling pipeline to prepare recorded footage for visual analysis.",
      "Applied computer vision detection routines to surface entities and visual signals across sequential frames.",
      "Structured automated tagging outputs so analysts can review and jump directly to flagged moments.",
    ],
    architecture: {
      overview:
        "A frame-level pipeline converts raw video streams into sampled frame sequences, extracts visual detections across time, and outputs structured, reviewable timeline tags.",
      layers: [
        {
          name: "Video Ingestion & Frame Sampling",
          detail: "Loads video sequences and samples frames systematically to balance temporal coverage with compute budget.",
        },
        {
          name: "Visual Perception Pipeline",
          detail: "Detects relevant visual entities, patterns, and regions of interest across sampled frames.",
        },
        {
          name: "Temporal Aggregation & Tagging",
          detail: "Combines consecutive frame-level signals into coherent, reviewable sequence tags.",
        },
        {
          name: "Structured Output Timeline",
          detail: "Organizes tagged segments into navigable timelines designed to assist human review.",
        },
      ],
    },
    technicalDecisions: [
      {
        decision: "Adaptive frame sampling over exhaustive frame processing",
        rationale:
          "Sampling preserves meaningful tactical transitions while keeping experimentation and inference fast enough for practical iteration.",
      },
      {
        decision: "Human-in-the-loop analyst assistance",
        rationale:
          "Framing tags as verifiable suggestions rather than fully autonomous labels keeps subtle tactical context under expert control.",
      },
    ],
    implementation: [
      "Built Python and OpenCV pipelines for video loading, frame extraction, and sequential inspection.",
      "Processed sampled frames to extract structured visual observations across tactical clips.",
      "Formatted outputs as time-aligned tags to streamline review workflows.",
    ],
    outcomes: [
      "Established a working pipeline converting unstructured video streams into structured, navigable tagged segments.",
      "Reduced manual sequence-scanning effort during exploratory analysis of recorded clips.",
      "Lesson learned: temporal smoothing across neighboring frames is critical to avoid noisy flicker in automated video tags.",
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
      "A data science study in an airport ground-handling context pairing exploratory analysis with complementary classification (delay risk) and regression (delay duration) models.",
    stack: ["Python", "Scikit-learn", "Classification", "Regression", "EDA", "Pandas"],
    diagramType: "flight",
    confidentialityNote:
      "Presented without proprietary airline datasets, operational schedules, or confidential internal figures.",
    problem:
      "Flight delays propagate across ground-handling schedules, equipment allocation, and turnaround windows. Anticipating both whether a delay will occur and its likely duration requires distinct modeling objectives.",
    contribution: [
      "Cleaned operational flight records and performed exploratory analysis to identify delay skew, seasonality, and turnaround patterns.",
      "Engineered strictly pre-flight temporal and contextual features designed to prevent post-departure target leakage.",
      "Trained, evaluated, and compared supervised classification and regression models for delay occurrence and duration.",
    ],
    architecture: {
      overview:
        "A dual-track supervised pipeline transforms cleaned operational tables into leak-free pre-flight features feeding parallel classification and regression estimators.",
      layers: [
        {
          name: "Data Cleaning & Integration",
          detail: "Resolves missing values, inconsistent timestamps, and categorical encodings across operational attributes.",
        },
        {
          name: "Exploratory Delay Analysis",
          detail: "Profiles delay frequency, heavy-tailed duration skew, temporal seasonality, and influential operational factors.",
        },
        {
          name: "Leak-Free Feature Engineering",
          detail: "Builds calendar, route, and schedule-context features strictly available before departure.",
        },
        {
          name: "Dual Modeling Track",
          detail: "Pairs classification (delay risk flag) with regression (estimated delay duration) for fuller operational context.",
        },
      ],
    },
    technicalDecisions: [
      {
        decision: "Pairing classification and regression instead of a single model",
        rationale:
          "Ground-handling planners need both early binary/severity risk signals and estimated duration ranges to prioritize resources.",
      },
      {
        decision: "Strict temporal leakage prevention",
        rationale:
          "Excluding variables only known after departure ensures validation reflects true pre-flight forecasting conditions.",
      },
      {
        decision: "Baseline-first error analysis",
        rationale:
          "Inspecting residuals and class imbalance on clean baselines reveals which features genuinely carry signal before tuning complex models.",
      },
    ],
    implementation: [
      "Conducted comprehensive EDA using Pandas to examine delay distributions and temporal dependencies.",
      "Built preprocessing and split pipelines separating training and validation without leaking future state.",
      "Evaluated classification and regression estimators across skewed delay regimes to understand trade-offs.",
    ],
    outcomes: [
      "Delivered a structured, leak-free modeling workflow framing flight delays through both likelihood and duration lenses.",
      "Clarified operational drivers and data-quality constraints shaping predictability in ground-handling operations.",
      "Lesson learned: in skewed real-world operations data, guarding against target leakage and choosing imbalance-aware evaluation matters more than chasing complex models.",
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
    level: "Professional",
    proficiencyNote: "Academic and professional engineering language.",
  },
  {
    name: "English",
    level: "Professional (B2+)",
    proficiencyNote: "Technical writing, research, and engineering collaboration.",
  },
  {
    name: "Portuguese",
    level: "A1, Beginner",
    proficiencyNote: "Foundational vocabulary and basic conversation.",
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
 * Contact links — GitHub and LinkedIn are verified public profiles.
 * Email and CV stay null until real public details and a PDF are provided.
 */
export const CONTACT_LINKS: ContactLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/zellazi-zahra",
    href: "https://www.linkedin.com/in/zellazi-zahra/",
    note: "Professional profile and direct messaging.",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@ZahraZellazi",
    href: "https://github.com/ZahraZellazi",
    note: "Public repositories and code.",
  },
  {
    id: "email",
    label: "Email",
    handle: "Not published yet",
    href: null,
    note: "Add a public mailto: address when ready.",
  },
  {
    id: "cv",
    label: "Curriculum Vitae",
    handle: "Available on request",
    href: null,
    note: "Public PDF not attached yet.",
  },
];
