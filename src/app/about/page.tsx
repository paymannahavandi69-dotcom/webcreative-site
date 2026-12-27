import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Payman Nahavandi | AI Backend & Multi-Agent Engineer",
  description:
    "Learn about Payman Nahavandi, founder of WebCreative, specializing in RAG systems, CrewAI multi-agent AI, Document AI, Voice AI, and FastAPI backends.",
  alternates: { canonical: "https://webcreative.site/about" }
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
        About Payman Nahavandi
      </h1>
      <p className="text-base text-sky-300 font-semibold mt-2">
        AI Backend &amp; Multi-Agent Engineer — Founder of WebCreative
      </p>

      <div className="glass-strong rounded-2xl p-6 sm:p-8 mt-8 space-y-5 text-sm text-slate-300 leading-relaxed">
        <p>
          I specialize in engineering practical, production-oriented AI systems that connect large
          language models with real tools, private documents, voice interfaces, and secure Python
          backends.
        </p>
        <p>
          My work focuses on six core pillars: Retrieval-Augmented Generation (RAG), CrewAI
          multi-agent workflows, Document AI &amp; OCR automation, Voice AI assistants with
          Norwegian and English support, FastAPI backend architecture, and web scraping automation.
        </p>
        <p>
          Rather than building fragile prototypes, I design systems with clear separation between
          data ingestion, retrieval, agent orchestration, guardrails, and API security. This allows
          teams to deploy AI workflows they can inspect, maintain, and extend.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-3">Core Technical Stack</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            <li>• AI &amp; RAG: LangChain, ChromaDB, HuggingFace Embeddings, Groq API, Ollama</li>
            <li>• Multi-Agent: CrewAI, Tools, Agent Memory, Guardrails, Sequential Workflows</li>
            <li>• Document &amp; Voice: OCR, Vision LLM Extraction, Whisper STT, Edge-TTS</li>
            <li>• Backend: Python, FastAPI, SQLAlchemy, SQLite, Pydantic, JWT Security</li>
            <li>• Automation &amp; UI: Playwright, BeautifulSoup, Streamlit, Next.js, Tailwind CSS</li>
          </ul>
        </div>
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-3">Engineering Principles</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            <li>• Ground AI answers in verified retrieved documents.</li>
            <li>• Keep API keys and secrets strictly server-side.</li>
            <li>• Validate all LLM outputs with strict schemas and guardrails.</li>
            <li>• Build responsive, fast, SEO-friendly web experiences.</li>
            <li>• Maintain transparent status and honest reporting on every project.</li>
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/projects"
          className="px-6 py-3 rounded-full text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 inline-flex items-center gap-2"
        >
          View Projects &amp; Case Studies <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/contact"
          className="px-6 py-3 rounded-full text-xs font-bold text-sky-200 border border-sky-400/40"
        >
          Contact Payman
        </Link>
      </div>
    </div>
  );
}
