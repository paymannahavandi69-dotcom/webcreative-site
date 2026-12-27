import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import AIArchitecture from "@/components/AIArchitecture";
import JsonLd from "@/components/JsonLd";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "AI Backend & Multi-Agent Engineer | Custom RAG & CrewAI Solutions",
  description:
    "WebCreative by Payman Nahavandi builds custom RAG chatbots, CrewAI multi-agent systems, Document AI OCR pipelines, Voice AI assistants, and secure FastAPI backends.",
  alternates: { canonical: "https://webcreative.site" }
};

const CAPABILITY_GROUPS = [
  {
    title: "AI Development & RAG",
    items: [
      "AI Chatbots",
      "RAG Systems",
      "LangChain",
      "ChromaDB",
      "HuggingFace Embeddings",
      "Groq API",
      "OpenAI-compatible APIs",
      "Ollama Local Models",
      "Semantic Search",
      "Document Retrieval",
      "Document Question Answering"
    ]
  },
  {
    title: "Multi-Agent Systems",
    items: [
      "CrewAI",
      "Multi-Agent Workflows",
      "Agents & Tools",
      "Agent Memory",
      "Sequential Processes",
      "Guardrails",
      "Error Handling",
      "AI Research & Reporting"
    ]
  },
  {
    title: "Document Processing & OCR",
    items: [
      "Invoice Processing",
      "Document Text Extraction",
      "OCR",
      "Vision LLM Integration",
      "Structured Data Extraction",
      "Document Automation"
    ]
  },
  {
    title: "Voice AI",
    items: [
      "Whisper Speech-to-Text",
      "Edge-TTS",
      "Text-to-Speech",
      "Voice Assistants",
      "Norwegian Speech Support"
    ]
  },
  {
    title: "Backend Development",
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "SQLAlchemy",
      "SQLite",
      "Pydantic",
      "JWT Authentication",
      "Secure File Uploads",
      "API Security",
      "Guardrails"
    ]
  },
  {
    title: "Web Scraping & Automation",
    items: [
      "Playwright",
      "BeautifulSoup",
      "Requests",
      "Browser Automation",
      "Data Extraction",
      "Workflow Automation"
    ]
  },
  {
    title: "Frontend & Deployment",
    items: [
      "Streamlit",
      "Next.js",
      "Tailwind CSS",
      "Netlify",
      "Render",
      "Streamlit Cloud",
      "Docker Fundamentals",
      "Git & GitHub"
    ]
  }
];

export default function HomePage() {
  const serviceListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: SERVICES.map((svc, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: svc.title,
      url: "https://webcreative.site/services/" + svc.slug
    }))
  };

  return (
    <div>
      <JsonLd data={serviceListSchema} />

      {/* COMPACT HERO */}
      <section className="px-4 sm:px-6 pt-8 pb-3 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass text-[11px] font-semibold text-sky-300 mb-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Payman Nahavandi — AI Backend &amp; Multi-Agent Engineer
        </div>
        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
          Build Production AI Systems with{" "}
          <span className="neon-text">RAG, Multi-Agent Crews &amp; FastAPI</span>
        </h1>
        <div className="flex flex-wrap justify-center gap-3 mt-5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 shadow-glowPurple"
          >
            Start a Project <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold text-sky-200 border border-sky-400/40 glass"
          >
            Explore Services
          </Link>
        </div>
      </section>

      {/* FUTURION DASHBOARD TEMPLATE */}
      <AIArchitecture />

      {/* FULL AI & ENGINEERING CAPABILITIES */}
      <section className="px-4 sm:px-6 py-14 border-t border-purple-500/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Complete AI &amp; Backend <span className="neon-text">Capabilities</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Every capability below is part of Payman Nahavandi&apos;s production engineering stack.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITY_GROUPS.map((group) => (
              <div key={group.title} className="glass-strong rounded-2xl p-5">
                <h3 className="text-sm font-bold text-sky-300 mb-3">{group.title}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg text-[11px] bg-[#050918] border border-indigo-400/25 text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="px-4 sm:px-6 py-14 border-t border-purple-500/15">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-bold mb-3">
              Featured Case Study
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Trygg Nett AI Dashboard
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed mt-3">
              A full-stack AI automation platform combining a RAG customer support chatbot,
              CrewAI multi-agent competitor analysis, Norwegian language reports, invoice and
              document OCR, and a Norwegian voice assistant powered by Whisper STT and Edge-TTS.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                href="/projects"
                className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600"
              >
                Read Full Case Study
              </Link>
              <a
                href="https://trygg-nett-portfolio.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-xs font-bold text-sky-200 border border-sky-400/40"
              >
                Portfolio Preview
              </a>
              <a
                href="https://cwxjhlwchczanydrtegffj.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-xs font-bold text-emerald-200 border border-emerald-400/40"
              >
                Live Demo
              </a>
            </div>
          </div>

          <div className="glass-strong rounded-2xl p-6 space-y-3 text-xs text-slate-300">
            <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
              System Architecture Snapshot
            </div>
            {[
              "RAG Customer Support Chatbot",
              "CrewAI Multi-Agent Competitor Analysis",
              "Norwegian Language Reports",
              "Invoice and Document OCR",
              "Whisper STT + Edge-TTS Voice Assistant",
              "FastAPI + SQLAlchemy + JWT Security"
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 py-14">
        <div className="max-w-4xl mx-auto glass-strong rounded-3xl p-8 text-center">
          <h2 className="text-2xl font-extrabold text-white">
            Ready to Build Your Custom AI System?
          </h2>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Link
              href="/contact"
              className="px-7 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 shadow-glowPurple"
            >
              Start a Project
            </Link>
            <a
              href="mailto:paymannahavandi69@gmail.com"
              className="px-7 py-3 rounded-full text-sm font-bold text-sky-200 border border-sky-400/40"
            >
              Send an Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
