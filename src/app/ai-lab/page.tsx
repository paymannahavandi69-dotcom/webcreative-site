import type { Metadata } from "next";
import Link from "next/link";
import AiLabInteractive from "@/components/AiLabInteractive";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Interactive AI Lab | RAG, CrewAI, OCR & Voice Demos | WebCreative",
  description:
    "Test interactive AI demos built by Payman Nahavandi: AI chat, RAG document assistant, CrewAI research workflow, web scraping preview, invoice extraction, and voice AI.",
  alternates: { canonical: "https://webcreative.site/ai-lab" }
};

export default function AiLabPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <div className="max-w-3xl mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Interactive AI Lab</h1>
        <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
          Explore independent AI capability demos. When the server has a valid{" "}
          <code className="text-sky-300">GROQ_API_KEY</code> configured, requests run live
          against Groq (<code className="text-sky-300">openai/gpt-oss-20b</code>). Otherwise,
          demos transparently switch to clearly labeled Sample Mode.
        </p>
      </div>

      <AiLabInteractive />
    </div>
  );
}
