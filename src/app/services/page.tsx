import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Development & Backend Services | WebCreative",
  description:
    "Explore WebCreative AI development services: RAG systems, CrewAI multi-agent AI, Document AI & OCR, Voice AI, FastAPI backend development, and AI automation.",
  alternates: { canonical: "https://webcreative.site/services" }
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <div className="max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          AI &amp; Backend Development Services
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed">
          Production-ready engineering solutions for international teams. Select a specialized
          service to inspect capabilities, architecture, technologies, and FAQs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {SERVICES.map((svc) => (
          <Link
            key={svc.slug}
            href={"/services/" + svc.slug}
            className="glass-strong rounded-2xl p-6 flex flex-col justify-between hover:border-sky-400/60 transition group"
          >
            <div>
              <div
                className="text-[11px] font-bold uppercase tracking-wider mb-2"
                style={{ color: svc.hex }}
              >
                {svc.subtitle}
              </div>
              <h2 className="text-lg font-bold text-white group-hover:text-sky-200">
                {svc.title}
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed mt-2">{svc.shortDesc}</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-sky-300">
              Explore Solution <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
