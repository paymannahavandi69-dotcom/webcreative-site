import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import ContactFormAiHelper from "@/components/ContactFormAiHelper";
import { Mail, Linkedin, Github, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Start a Project | WebCreative — Payman Nahavandi",
  description:
    "Contact Payman Nahavandi at WebCreative for RAG systems, CrewAI multi-agent AI, Document AI, Voice AI, and FastAPI backend development.",
  alternates: { canonical: "https://webcreative.site/contact" }
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
        Start a Project
      </h1>
      <p className="text-sm text-slate-300 mt-3 max-w-2xl">
        Share your requirements for RAG systems, multi-agent AI, Document AI,
        Voice AI, or backend development. Reach out via the form, direct email,
        or LinkedIn.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 mt-10">
        <ContactForm />

        <aside className="space-y-4">
          <ContactFormAiHelper />

          <div className="glass rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white">
              Direct Contact Channels
            </h2>

            <a
              href="mailto:paymannahavandi69@gmail.com"
              className="flex items-center gap-3 text-xs text-slate-200 hover:text-sky-300 break-all"
            >
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
              paymannahavandi69@gmail.com
            </a>

            <a
              href="https://www.linkedin.com/in/payman-nahavandi-4170a7458"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs text-slate-200 hover:text-purple-300"
            >
              <Linkedin className="w-4 h-4 text-purple-400 shrink-0" />
              Connect on LinkedIn
            </a>

            <a
              href="https://github.com/paymannahavandi69-dotcom"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs text-slate-200 hover:text-sky-300"
            >
              <Github className="w-4 h-4 text-emerald-400 shrink-0" />
              GitHub Profile
            </a>
          </div>

          <div className="glass rounded-2xl p-6 text-xs text-slate-400 leading-relaxed">
            <div className="font-bold text-white mb-2">
              Response &amp; Privacy
            </div>
            Your project details are used solely to respond to your inquiry. Never
            share passwords or secret API keys in messages.
          </div>
        </aside>
      </div>
    </div>
  );
}
