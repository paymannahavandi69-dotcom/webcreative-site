import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CheckCircle2, ExternalLink, ShieldCheck, Cpu, Server, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Trygg Nett AI Dashboard | WebCreative",
  description:
    "Explore WebCreative case studies including Trygg Nett AI Dashboard: RAG support chatbot, CrewAI multi-agent analysis, Norwegian reports, invoice OCR, and Norwegian Voice AI.",
  alternates: { canonical: "https://webcreative.site/projects" }
};

export default function ProjectsPage() {
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: "Trygg Nett AI Dashboard",
    creator: { "@type": "Person", name: "Payman Nahavandi" },
    url: "https://trygg-nett-portfolio.netlify.app",
    description:
      "AI dashboard featuring RAG customer support, CrewAI multi-agent competitor analysis, Norwegian reports, invoice OCR, and Norwegian voice assistant."
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://webcreative.site" },
      { "@type": "ListItem", position: 2, name: "Projects", item: "https://webcreative.site/projects" }
    ]
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <JsonLd data={projectSchema} />
      <JsonLd data={breadcrumbSchema} />

      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
        Projects &amp; Case Studies
      </h1>
      <p className="text-sm text-slate-300 mt-3 max-w-3xl">
        Real AI and backend engineering systems built with RAG, CrewAI multi-agent
        orchestration, OCR document pipelines, voice AI, and secure FastAPI services.
      </p>

      <div className="glass-strong rounded-3xl p-6 sm:p-10 mt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              Featured Case Study
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Trygg Nett AI Dashboard
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://trygg-nett-portfolio.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600"
            >
              Portfolio Link <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://cwxjhlwchczanydrtegffj.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold text-emerald-200 border border-emerald-400/50"
            >
              Live Demo <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 text-xs text-slate-300 leading-relaxed">
          <div>
            <h3 className="text-sm font-bold text-sky-300 mb-2">Project Overview</h3>
            <p>
              Trygg Nett AI Dashboard is an integrated AI platform designed to unify customer
              support automation, competitor research, document invoice processing, and
              Norwegian voice interaction inside a single architecture.
            </p>

            <h3 className="text-sm font-bold text-sky-300 mt-6 mb-2">
              Project Challenges
            </h3>
            <ul className="space-y-2">
              <li>• Grounding support answers in private business knowledge without hallucinations.</li>
              <li>• Coordinating multi-step competitor analysis with structured Norwegian reporting.</li>
              <li>• Extracting reliable invoice fields from varied document layouts.</li>
              <li>• Supporting Norwegian speech recognition and natural spoken replies.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-purple-300 mb-2">AI Features</h3>
            <ul className="space-y-2">
              {[
                "RAG Customer Support Chatbot",
                "CrewAI Multi-Agent Competitor Analysis",
                "Norwegian Language Reports",
                "Invoice and Document OCR",
                "Norwegian Voice Assistant",
                "Whisper Speech-to-Text",
                "Edge-TTS Text-to-Speech",
                "Prompt Injection Guardrails"
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <div className="glass rounded-2xl p-5">
            <Cpu className="w-5 h-5 text-sky-400 mb-2" />
            <h4 className="text-sm font-bold text-white">Technical Architecture</h4>
            <p className="text-xs text-slate-400 mt-1.5">
              Modular AI services connecting retrieval, multi-agent crews, OCR extraction, and
              TTS/STT pipelines through clean API boundaries.
            </p>
          </div>
          <div className="glass rounded-2xl p-5">
            <Server className="w-5 h-5 text-purple-400 mb-2" />
            <h4 className="text-sm font-bold text-white">Backend Architecture</h4>
            <p className="text-xs text-slate-400 mt-1.5">
              FastAPI endpoints, SQLAlchemy ORM models, SQLite persistence, JWT authentication,
              and Pydantic schema validation.
            </p>
          </div>
          <div className="glass rounded-2xl p-5">
            <ShieldCheck className="w-5 h-5 text-emerald-400 mb-2" />
            <h4 className="text-sm font-bold text-white">Security &amp; Guardrails</h4>
            <p className="text-xs text-slate-400 mt-1.5">
              JWT route protection, server-side secret isolation, prompt injection guardrails,
              and structured error handling.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {["RAG", "CrewAI", "Whisper", "Edge-TTS", "OCR", "FastAPI", "SQLAlchemy", "JWT", "Next.js", "Streamlit"].map(
              (t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-[11px] bg-sky-500/10 border border-sky-400/30 text-sky-200"
                >
                  {t}
                </span>
              )
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="text-xs font-bold text-purple-300 hover:text-white">
              Build a Similar System →
            </Link>
            <Link href="/" className="text-xs font-bold text-sky-300 hover:text-white">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
