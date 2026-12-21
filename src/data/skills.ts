export interface SkillGroup {
  id: string;
  title: string;
  emoji: string;
  accent: string;
  description: string;
  items: { name: string; info: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    emoji: "🤖",
    accent: "from-[#2563EB] to-[#38BDF8]",
    description: "Core modeling, deep learning, vision perception, and applied ML experimentation.",
    items: [
      { name: "Python", info: "Primary language for ML, data pipelines, and AI services." },
      { name: "PyTorch", info: "Deep learning experimentation and neural architectures." },
      { name: "TensorFlow", info: "Training and evaluating neural & vision classifiers." },
      { name: "Scikit-learn", info: "Classical ML, preprocessing, classification & regression." },
      { name: "Hugging Face", info: "Pretrained transformers, embeddings, and NLP models." },
      { name: "Keras", info: "Rapid prototyping for deep neural networks." },
      { name: "OpenCV", info: "Image & video frame processing pipelines." },
      { name: "YOLO", info: "Object detection and automated video tagging." },
    ],
  },
  {
    id: "llm-eng",
    title: "LLM Engineering",
    emoji: "🧠",
    accent: "from-[#7C3AED] to-[#C084FC]",
    description: "Building structured, grounded, evaluable generative AI workflows beyond ad-hoc prompts.",
    items: [
      { name: "LLMs", info: "Azure OpenAI (GPT-4.1, GPT-4.1 mini) and open-weights Llama 3." },
      { name: "RAG", info: "Retrieval-augmented generation grounded in real context." },
      { name: "Agentic RAG", info: "Multi-step retrieval and tool-assisted prototyping." },
      { name: "NLP", info: "Text parsing, extraction, and language representation." },
      { name: "Prompt Engineering", info: "Modular, versioned, schema-oriented prompts." },
      { name: "Semantic Search", info: "Dense embedding similarity beyond keyword matching." },
      { name: "Structured Outputs", info: "JSON-schema-constrained deterministic extraction." },
      { name: "Model Evaluation", info: "Benchmarking reliability, consistency, and edge cases." },
    ],
  },
  {
    id: "data-eng",
    title: "Data Engineering",
    emoji: "🏗️",
    accent: "from-[#0EA5E9] to-[#2563EB]",
    description: "Reliable lakehouse architectures and distributed pipelines feeding analytics and AI.",
    items: [
      { name: "PySpark", info: "Distributed ingestion and schema normalization." },
      { name: "Apache Spark", info: "Large-scale batch processing fundamentals." },
      { name: "Hadoop", info: "Distributed storage and big-data ecosystem exposure." },
      { name: "Azure Databricks", info: "Unified lakehouse workspace and compute." },
      { name: "Delta Lake", info: "ACID medallion layers (Bronze / Silver / Gold)." },
      { name: "dbt", info: "Modular, testable SQL analytics modeling." },
      { name: "Prefect", info: "Workflow orchestration and scheduling." },
      { name: "MLflow", info: "Experiment tracking and lifecycle discipline." },
    ],
  },
  {
    id: "databases",
    title: "Databases & Search",
    emoji: "🗄️",
    accent: "from-[#F97316] to-[#FB7185]",
    description: "Relational, document, graph, cloud, and vector storage tailored to the workload.",
    items: [
      { name: "PostgreSQL", info: "Relational storage for analytics & Flask backends." },
      { name: "MySQL", info: "Structured operational data sources." },
      { name: "MongoDB", info: "Document-oriented NoSQL storage." },
      { name: "Neo4j", info: "Graph database fundamentals." },
      { name: "FAISS", info: "Local dense vector similarity indexing." },
      { name: "Cosmos DB", info: "Azure globally distributed NoSQL exposure." },
    ],
  },
  {
    id: "cloud-infra",
    title: "Cloud & Infrastructure",
    emoji: "☁️",
    accent: "from-[#10B981] to-[#0EA5E9]",
    description: "Containerization, cloud foundations, orchestration, and repeatable CI/CD habits.",
    items: [
      { name: "Azure", info: "OpenAI, Databricks, Cognitive Search & Blob Storage." },
      { name: "Docker", info: "Containerized reproducible services." },
      { name: "Kubernetes", info: "Container orchestration fundamentals." },
      { name: "Helm", info: "Kubernetes packaging exposure." },
      { name: "Terraform", info: "Infrastructure-as-code exposure." },
      { name: "CI/CD", info: "Automated build, test, and deployment practices." },
      { name: "RabbitMQ", info: "Asynchronous messaging fundamentals." },
    ],
  },
  {
    id: "programming",
    title: "Programming & Development",
    emoji: "💻",
    accent: "from-[#84CC16] to-[#22D3EE]",
    description: "Languages and frameworks for turning models and pipelines into real applications.",
    items: [
      { name: "Python", info: "Primary AI, ML, and data engineering language." },
      { name: "SQL", info: "Analytical modeling and lakehouse transformations." },
      { name: "R", info: "Statistical analysis and time-series coursework." },
      { name: "JavaScript", info: "Full-stack MERN web development." },
      { name: "TypeScript", info: "Type-safe modern frontend engineering." },
      { name: "React", info: "Interactive web interfaces." },
      { name: "Node.js", info: "RESTful backend API development." },
      { name: "Flask", info: "Lightweight Python ML model serving." },
      { name: "Tornado", info: "Asynchronous Python web framework exposure." },
    ],
  },
];
