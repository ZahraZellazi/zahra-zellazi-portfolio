import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import { SITE_INFO } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b1f4b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: SITE_INFO.seo.title,
  description: SITE_INFO.seo.description,
  keywords: [
    "Zahra Zellazi",
    "AI Engineer",
    "Data Engineer",
    "Machine Learning",
    "LLM Engineering",
    "RAG",
    "Azure OpenAI",
    "Azure Databricks",
    "Computer Vision",
    "ESPRIT",
  ],
  authors: [{ name: SITE_INFO.name }],
  openGraph: {
    title: SITE_INFO.seo.title,
    description: SITE_INFO.seo.description,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_INFO.seo.title,
    description: SITE_INFO.seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
