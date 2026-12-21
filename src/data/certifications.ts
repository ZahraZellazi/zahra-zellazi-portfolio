export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  brandKey: string;
  date?: string;
  category: string;
  accent: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nvidia-nlp",
    title: "Building Transformer-Based Natural Language Processing Applications",
    issuer: "NVIDIA",
    brandKey: "nvidia",
    category: "NLP & Transformers",
    accent: "from-[#65A30D] to-[#10B981]",
  },
  {
    id: "nvidia-anomaly",
    title: "Applications of AI for Anomaly Detection",
    issuer: "NVIDIA",
    brandKey: "nvidia",
    category: "Applied AI",
    accent: "from-[#84CC16] to-[#0D9488]",
  },
  {
    id: "aws-cloud",
    title: "AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    brandKey: "aws",
    category: "Cloud Fundamentals",
    accent: "from-[#F59E0B] to-[#F97316]",
  },
  {
    id: "hashgraph-2025",
    title: "Hashgraph Attendance Certificate",
    issuer: "Hashgraph",
    brandKey: "hashgraph",
    date: "October 2025",
    category: "Distributed Ledger",
    accent: "from-[#6366F1] to-[#8B5CF6]",
  },
];
