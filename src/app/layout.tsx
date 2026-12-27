import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL("https://webcreative.site"),
  title: {
    default: "WebCreative | AI Backend & Multi-Agent Engineer — Payman Nahavandi",
    template: "%s | WebCreative"
  },
  description:
    "Custom AI development services by Payman Nahavandi: RAG systems, CrewAI multi-agent workflows, Document AI & OCR, Voice AI, FastAPI backends, and web scraping automation.",
  keywords: [
    "AI Development Services",
    "RAG Chatbot Development",
    "Custom AI Chatbots",
    "Multi-Agent AI Development",
    "CrewAI Development",
    "AI Automation Services",
    "Document AI Development",
    "Invoice OCR Automation",
    "Voice AI Assistants",
    "FastAPI Backend Development",
    "AI Backend Development",
    "Web Scraping Automation"
  ],
  authors: [{ name: "Payman Nahavandi", url: "https://webcreative.site" }],
  creator: "Payman Nahavandi",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg"
  },
  alternates: {
    canonical: "https://webcreative.site"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://webcreative.site",
    siteName: "WebCreative",
    title: "WebCreative | AI Backend & Multi-Agent Engineer — Payman Nahavandi",
    description:
      "Production RAG systems, CrewAI multi-agent AI, Document AI & OCR, Voice AI, and secure FastAPI backends."
  },
  twitter: {
    card: "summary_large_image",
    title: "WebCreative | AI Backend & Multi-Agent Engineer",
    description:
      "Production RAG systems, CrewAI multi-agent AI, Document AI & OCR, Voice AI, and secure FastAPI backends."
  },
  robots: {
    index: true,
    follow: true
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {})
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Payman Nahavandi",
    jobTitle: "AI Backend & Multi-Agent Engineer",
    url: "https://webcreative.site",
    email: "mailto:paymannahavandi69@gmail.com",
    sameAs: [
      "https://www.linkedin.com/in/payman-nahavandi-4170a7458",
      "https://github.com/paymannahavandi69-dotcom"
    ],
    knowsAbout: [
      "RAG Systems",
      "CrewAI Multi-Agent AI",
      "FastAPI",
      "Document AI & OCR",
      "Voice AI",
      "Web Scraping Automation",
      "LangChain",
      "ChromaDB",
      "Groq API",
      "Whisper",
      "Edge-TTS"
    ]
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "WebCreative",
    url: "https://webcreative.site",
    description:
      "AI Backend, RAG, Multi-Agent, Document AI, Voice AI and FastAPI development services.",
    email: "paymannahavandi69@gmail.com",
    founder: { "@type": "Person", name: "Payman Nahavandi" }
  };

  const siteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "WebCreative",
    url: "https://webcreative.site",
    inLanguage: "en"
  };

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col antialiased selection:bg-purple-500/40 selection:text-white">
        <JsonLd data={personSchema} />
        <JsonLd data={orgSchema} />
        <JsonLd data={siteSchema} />
        <Header />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
