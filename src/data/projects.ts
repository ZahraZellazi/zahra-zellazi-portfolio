export type ProjectCategory =
  | "AI & LLM"
  | "Machine Learning"
  | "Computer Vision"
  | "Data Science"
  | "Data Engineering"
  | "Software Development";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  tags: ProjectCategory[];
  period?: string;
  emoji: string;
  visualType:
    | "recruitment"
    | "tactics"
    | "flight"
    | "terrace"
    | "emotion"
    | "forecast"
    | "cancer"
    | "churn"
    | "emissions"
    | "restaurant"
    | "insurance";
  overview: string;
  problemStatement: string;
  objectives: string[];
  contribution: string[];
  architecture: string;
  methodology: string;
  models: string[];
  technologies: string[];
  results: string;
  challenges: string[];
  learned: string[];
  githubUrl: string | null; // Never fabricate links
  confidentialityNote?: string;
}

export const PROJECT_FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "AI & LLM",
  "Machine Learning",
  "Computer Vision",
  "Data Science",
  "Data Engineering",
  "Software Development",
];

export const ALL_PROJECTS: ProjectItem[] = [
  {
    id: "ai-recruitment-platform",
    title: "AI-Powered Recruitment Platform",
    category: "AI & LLM",
    tags: ["AI & LLM", "Computer Vision", "Machine Learning"],
    period: "Academic Project · ESPRIT",
    emoji: "🤖",
    visualType: "recruitment",
    overview:
      "Multi-modal recruitment assistant combining document OCR, dense semantic retrieval with FAISS, RAG interview support with Llama 3, and a YOLOv8 computer vision component.",
    problemStatement:
      "Resume screening and interview preparation involve unstructured documents and manual context matching across disconnected tools.",
    objectives: [
      "Extract clean text from heterogeneous CV layouts automatically.",
      "Match profiles semantically rather than relying purely on exact keywords.",
      "Provide grounded, explainable interview preparation using local RAG.",
    ],
    contribution: [
      "Built the OCR parsing pipeline and text preprocessing workflow.",
      "Indexed Sentence Transformer embeddings inside FAISS for fast vector retrieval.",
      "Integrated Llama 3 RAG generation and prototyped the YOLOv8 vision module.",
    ],
    architecture:
      "OCR document ingestion → chunking & Sentence Transformers embeddings → FAISS vector index → Llama 3 grounded RAG layer + independent YOLOv8 computer vision module.",
    methodology:
      "Iterative modular prototyping separating parsing, retrieval, generation, and vision tracks so each component could be tested independently.",
    models: ["Sentence Transformers", "Llama 3", "YOLOv8"],
    technologies: ["Python", "OCR", "Sentence Transformers", "FAISS", "RAG", "Llama 3", "YOLOv8"],
    results:
      "Delivered an end-to-end multimodal prototype demonstrating transparent retrieval-grounded outputs (no public benchmark figure claimed).",
    challenges: [
      "Handling inconsistent PDF layouts and OCR noise before chunking.",
      "Balancing retrieved context window size against generation coherence.",
    ],
    learned: [
      "Upstream document cleanliness and chunking strategy shape RAG quality more than swapping downstream models.",
    ],
    githubUrl: null,
  },
  {
    id: "tacticsense",
    title: "TacTicSense — Football Analytics",
    category: "Computer Vision",
    tags: ["Computer Vision", "Machine Learning", "Software Development"],
    period: "Academic Project · ESPRIT",
    emoji: "⚽",
    visualType: "tactics",
    overview:
      "Football video analytics and tactical platform exploring automated tagging, visual tracking, and player-focused predictive modeling.",
    problemStatement:
      "Manually reviewing and tagging full match footage is slow and repetitive, limiting analysts' ability to navigate key tactical sequences.",
    objectives: [
      "Automate video inspection and structured sequence tagging.",
      "Surface visual signals cleanly for coach and analyst review.",
    ],
    contribution: [
      "Built video ingestion, frame sampling, and computer vision analysis routines.",
      "Structured automated tagging outputs and helped integrate analytics components with the application layer.",
    ],
    architecture:
      "Video input → frame sampling → visual detection & tracking → structured timeline tags exposed to the web interface.",
    methodology:
      "Balanced frame-sampling intervals with visual detection stability to keep tactical analysis practical.",
    models: ["Computer Vision Detection", "Supervised ML Models"],
    technologies: ["Python", "OpenCV", "YOLO", "Scikit-learn", "React", "Node.js"],
    results:
      "Functional tactical analytics prototype turning raw video sequences into structured, navigable tagged segments.",
    challenges: [
      "Maintaining tag consistency across camera pans and fast player movement.",
      "Managing compute overhead across long video clips.",
    ],
    learned: [
      "Temporal smoothing and disciplined frame sampling are essential for usable automated video tagging.",
    ],
    githubUrl: null,
  },
  {
    id: "flight-delay-prediction",
    title: "Flight Delay Prediction",
    category: "Data Science",
    tags: ["Data Science", "Machine Learning", "Data Engineering"],
    period: "July – September 2025 · Tunisair Handling",
    emoji: "✈️",
    visualType: "flight",
    overview:
      "Operational aviation analytics project predicting delay occurrence, flight duration, and delay root causes during a Data Science internship at Tunisair Handling.",
    problemStatement:
      "Flight delays ripple through ground-handling teams, schedules, and turnaround windows. Planners need early risk signals, duration estimates, and likely cause categories.",
    objectives: [
      "Classify whether a flight is likely to experience a delay.",
      "Estimate delay/flight duration using regression.",
      "Predict multiclass delay causes and surface insights via Power BI.",
    ],
    contribution: [
      "Performed EDA, feature engineering, and imbalance handling with SMOTE.",
      "Trained and compared Random Forest and XGBoost models across classification and regression tasks.",
      "Connected PostgreSQL storage, Flask API serving, and Power BI dashboards.",
    ],
    architecture:
      "Operational data → PostgreSQL → Python/Pandas preprocessing + SMOTE → Random Forest & XGBoost models → Flask endpoint & Power BI dashboard.",
    methodology:
      "Structured exploratory analysis followed by leak-free pre-flight feature design and multi-task supervised modeling.",
    models: ["Random Forest", "XGBoost", "SMOTE"],
    technologies: ["Python", "Pandas", "Scikit-learn", "XGBoost", "PostgreSQL", "Flask", "Power BI"],
    results:
      "Delivered an integrated predictive analytics workflow supporting ground-handling decision visibility without exposing proprietary airline figures.",
    challenges: [
      "Severe class imbalance across delay causes.",
      "Preventing target leakage from post-departure operational variables.",
    ],
    learned: [
      "Pairing classification, regression, and interpretable dashboards creates far more operational value than a single standalone score.",
    ],
    githubUrl: null,
    confidentialityNote:
      "Proprietary airline datasets and internal operational metrics are omitted.",
  },
  {
    id: "paris-commercial-terraces",
    title: "Paris Commercial Terraces Analysis",
    category: "Data Science",
    tags: ["Data Science", "Data Engineering"],
    period: "Academic Project · ESPRIT",
    emoji: "🗺️",
    visualType: "terrace",
    overview:
      "Geospatial and exploratory data analysis of commercial terraces in Paris to uncover urban density, spatial distribution, and business patterns.",
    problemStatement:
      "Large municipal open-data records are difficult to interpret in raw tabular form without structured cleaning and geographic visualization.",
    objectives: [
      "Clean and structure municipal terrace records.",
      "Reveal neighborhood-level spatial concentration and category patterns.",
    ],
    contribution: [
      "Cleaned geospatial and categorical attributes and created analytical visualizations and maps.",
    ],
    architecture:
      "Open municipal dataset → cleaning & normalization → exploratory statistics → geospatial mapping & dashboard visuals.",
    methodology:
      "Descriptive statistics, grouping by arrondissement/type, and visual storytelling over geographic coordinates.",
    models: ["Exploratory & Spatial Analysis"],
    technologies: ["Python", "Pandas", "NumPy", "Data Visualization"],
    results:
      "Clear visual exploration highlighting spatial distribution patterns across Paris districts (no unverified numerical claims added).",
    challenges: [
      "Normalizing inconsistent address and geometry fields in public datasets.",
    ],
    learned: [
      "Strong data cleaning unlocks far richer insight than complex plotting alone.",
    ],
    githubUrl: null,
  },
  {
    id: "emotion-recognition-speech",
    title: "Emotion Recognition in Speech",
    category: "Machine Learning",
    tags: ["Machine Learning", "AI & LLM"],
    period: "Academic Project · ESPRIT",
    emoji: "🎙️",
    visualType: "emotion",
    overview:
      "Audio machine learning project classifying emotional states from human speech signals using acoustic feature extraction and deep learning.",
    problemStatement:
      "Spoken emotion carries subtle prosodic, pitch, and spectral cues that standard text transcription strips away completely.",
    objectives: [
      "Extract informative acoustic representations from speech waveforms.",
      "Classify vocal emotions accurately across labeled speech datasets.",
    ],
    contribution: [
      "Handled audio preprocessing, feature extraction, model training, and evaluation comparisons.",
    ],
    architecture:
      "Raw audio waveforms → spectral/acoustic feature extraction → deep/classical classification models → confusion-matrix diagnostics.",
    methodology:
      "Iterative feature representation and supervised evaluation across emotion classes.",
    models: ["Deep Learning", "Audio Classification"],
    technologies: ["Python", "TensorFlow", "Keras", "NumPy", "Scikit-learn"],
    results:
      "Built and evaluated a working speech-emotion classification pipeline (exact dataset score omitted until verified from original notebook).",
    challenges: [
      "Differentiating acoustically similar emotional classes across speakers.",
    ],
    learned: [
      "Domain-appropriate audio features and speaker-aware splits matter hugely for generalization.",
    ],
    githubUrl: null,
  },
  {
    id: "industrial-production-forecasting",
    title: "Industrial Production and Construction Forecasting",
    category: "Data Science",
    tags: ["Data Science", "Machine Learning"],
    period: "Academic Project · ESPRIT",
    emoji: "📈",
    visualType: "forecast",
    overview:
      "Time-series forecasting study analyzing and projecting industrial production and construction activity indicators.",
    problemStatement:
      "Macro-industrial series contain seasonality, trend shifts, and volatility that complicate short- and medium-term planning.",
    objectives: [
      "Analyze trend, seasonality, and stationarity behavior.",
      "Compare forecasting approaches for industrial and construction series.",
    ],
    contribution: [
      "Performed time-series decomposition, modeling, and forecast error evaluation.",
    ],
    architecture:
      "Historical indicator series → decomposition & stationarity checks → time-series models → out-of-sample forecast diagnostics.",
    methodology:
      "Classical time-series diagnostics paired with chronological train/test evaluation.",
    models: ["Time-Series Analysis"],
    technologies: ["Python", "R", "Pandas", "Statistical Analysis"],
    results:
      "Structured forecasting workflow illuminating cyclical trends in industrial and construction activity.",
    challenges: [
      "Handling structural breaks and seasonal variance without leakage.",
    ],
    learned: [
      "Strict chronological validation is non-negotiable for honest time-series evaluation.",
    ],
    githubUrl: null,
  },
  {
    id: "colon-cancer-classification",
    title: "Colon Cancer Classification",
    category: "Computer Vision",
    tags: ["Computer Vision", "Machine Learning"],
    period: "Academic Project · ESPRIT",
    emoji: "🧬",
    visualType: "cancer",
    overview:
      "Medical image classification project applying deep learning techniques to classify colon cancer imagery responsibly as an academic research exercise.",
    problemStatement:
      "Manual visual inspection of histopathological imagery is time-intensive and benefits from well-evaluated computer-assisted classification research.",
    objectives: [
      "Build a reproducible image preprocessing and deep learning classification pipeline.",
      "Evaluate sensitivity, specificity, and error patterns carefully.",
    ],
    contribution: [
      "Prepared image pipelines, trained classification models, and inspected evaluation diagnostics.",
    ],
    architecture:
      "Medical image dataset → augmentation & normalization → deep neural classifier → class-level diagnostics.",
    methodology:
      "Controlled train/validation/test splits with emphasis on medical evaluation nuance.",
    models: ["Deep Learning", "CNN Classification"],
    technologies: ["Python", "TensorFlow", "Keras", "OpenCV", "Scikit-learn"],
    results:
      "Academic research prototype exploring deep learning classification on colon imagery (no clinical claims made).",
    challenges: [
      "Avoiding overfitting on subtle visual texture differences.",
    ],
    learned: [
      "In high-stakes domains, interpretability and false-negative awareness outweigh headline accuracy.",
    ],
    githubUrl: null,
  },
  {
    id: "customer-churn-prediction",
    title: "Customer Churn Prediction",
    category: "Machine Learning",
    tags: ["Machine Learning", "Data Science"],
    period: "Academic Project · ESPRIT",
    emoji: "📉",
    visualType: "churn",
    overview:
      "Supervised machine learning project identifying customers at risk of churning so retention efforts can focus proactively.",
    problemStatement:
      "Acquiring new customers costs far more than retaining existing ones, yet churn drivers are hidden inside historical usage and billing records.",
    objectives: [
      "Explore behavioral features correlated with churn.",
      "Train and compare classification models on imbalanced churn targets.",
    ],
    contribution: [
      "Performed EDA, feature preprocessing, model training, and evaluation comparison.",
    ],
    architecture:
      "Customer records → preprocessing & encoding → supervised classifiers → risk evaluation metrics.",
    methodology:
      "Iterative baseline-to-ensemble modeling with imbalance-aware evaluation.",
    models: ["Classification Models", "Scikit-learn Estimators"],
    technologies: ["Python", "Pandas", "Scikit-learn", "Data Visualization"],
    results:
      "Delivered a structured churn-risk modeling workflow highlighting actionable retention indicators.",
    challenges: [
      "Balancing recall on churning customers against false-positive outreach cost.",
    ],
    learned: [
      "Precision–recall trade-offs should always be tied back to the business cost of intervention.",
    ],
    githubUrl: null,
  },
  {
    id: "gas-emissions-analysis",
    title: "Statistical Analysis of Gas Emissions",
    category: "Data Science",
    tags: ["Data Science"],
    period: "Academic Project · ESPRIT",
    emoji: "🌍",
    visualType: "emissions",
    overview:
      "Statistical study exploring gas emission datasets to characterize distributions, correlations, and sector/regional trends.",
    problemStatement:
      "Environmental datasets span multiple pollutants, sources, and timeframes requiring careful statistical framing to avoid misleading comparisons.",
    objectives: [
      "Summarize key emission distributions and outliers.",
      "Identify relationships between contributing variables and emission levels.",
    ],
    contribution: [
      "Conducted statistical analysis, hypothesis testing, and explanatory visualizations.",
    ],
    architecture:
      "Emission dataset → cleaning & normalization → statistical inference & correlation analysis → visual report.",
    methodology:
      "Descriptive and inferential statistical modeling with clear visual communication.",
    models: ["Statistical Analysis"],
    technologies: ["R", "Python", "Statistical Analysis", "Data Visualization"],
    results:
      "Produced a clear analytical summary of emission patterns and variable relationships.",
    challenges: [
      "Comparing skewed distributions cleanly across differing scales.",
    ],
    learned: [
      "Statistical assumptions and normalization choices directly shape the narrative drawn from data.",
    ],
    githubUrl: null,
  },
  {
    id: "restaurant-satisfaction-analysis",
    title: "Restaurant Customer Satisfaction Analysis",
    category: "Data Science",
    tags: ["Data Science", "AI & LLM"],
    period: "Academic Project · ESPRIT",
    emoji: "🍽️",
    visualType: "restaurant",
    overview:
      "Analytics project examining customer satisfaction signals and feedback patterns in the restaurant domain.",
    problemStatement:
      "Customer reviews and ratings contain rich operational feedback that is hard to synthesize manually across hundreds of entries.",
    objectives: [
      "Identify key drivers behind positive and negative satisfaction scores.",
      "Present findings in a clear, digestible visual summary.",
    ],
    contribution: [
      "Prepared feedback data, explored satisfaction drivers, and summarized insights visually.",
    ],
    architecture:
      "Review/survey data → cleaning & feature extraction → satisfaction modeling / exploratory analysis → visual findings.",
    methodology:
      "Exploratory analysis paired with structured sentiment/attribute inspection.",
    models: ["Exploratory & Satisfaction Analysis"],
    technologies: ["Python", "Pandas", "NLP", "Data Visualization"],
    results:
      "Clear breakdown of recurring satisfaction factors to inform service quality decisions.",
    challenges: [
      "Distinguishing noisy comments from genuine recurring operational themes.",
    ],
    learned: [
      "Combining qualitative reading with quantitative aggregation produces far better insights.",
    ],
    githubUrl: null,
  },
  {
    id: "cross-platform-insurance-app",
    title: "Cross-platform Insurance Application",
    category: "Software Development",
    tags: ["Software Development"],
    period: "Academic Project · ESPRIT",
    emoji: "📱",
    visualType: "insurance",
    overview:
      "Cross-platform software engineering project focused on delivering an accessible, unified insurance application experience.",
    problemStatement:
      "Policyholders expect consistent workflows across devices without duplicating logic across separate platform codebases.",
    objectives: [
      "Design clear user journeys for core insurance tasks.",
      "Build a maintainable cross-platform application architecture.",
    ],
    contribution: [
      "Contributed to application design, core features, and collaborative software development.",
    ],
    architecture:
      "Shared cross-platform client → structured backend/data flows → consistent responsive interfaces.",
    methodology:
      "Iterative team development with modular feature ownership.",
    models: ["Application Architecture"],
    technologies: ["Git", "React", "Node.js", "MySQL"],
    results:
      "Delivered a cohesive cross-platform academic software project strengthening full-stack engineering foundations.",
    challenges: [
      "Keeping UI consistency and state management clean across screens.",
    ],
    learned: [
      "Thoughtful software architecture and Git discipline accelerate collaborative engineering.",
    ],
    githubUrl: null,
  },
];
