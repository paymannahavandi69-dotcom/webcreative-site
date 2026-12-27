"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const serviceLinks = [
  { href: "/services/multi-agent-ai", label: "Multi-Agent AI Systems" },
  { href: "/services/rag-systems", label: "AI & RAG Development" },
  { href: "/services/document-ai-ocr", label: "Document AI & OCR" },
  { href: "/services/voice-ai", label: "Voice AI Development" },
  { href: "/services/backend-development", label: "Backend Development" },
  { href: "/services/ai-automation", label: "AI Automation & Scraping" }
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-purple-500/20 bg-[#02040c]/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="text-white font-extrabold text-lg tracking-wider">WebCreative</div>
          <div className="text-xs text-sky-300 tracking-widest uppercase mt-1">
            AI Backend &amp; Multi-Agent Engineering
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mt-4">
            Custom RAG systems, CrewAI multi-agent workflows, Document AI, Voice AI, and secure FastAPI backends for international teams.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a
              href="https://github.com/paymannahavandi69-dotcom"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-slate-300 hover:text-white hover:border-sky-400 transition"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/payman-nahavandi-4170a7458"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-slate-300 hover:text-white hover:border-purple-400 transition"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:paymannahavandi69@gmail.com"
              aria-label="Send email"
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-slate-300 hover:text-white hover:border-emerald-400 transition"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">Main Pages</h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li><Link href="/" className="hover:text-sky-300">Home</Link></li>
            <li><Link href="/about" className="hover:text-sky-300">About Payman</Link></li>
            <li><Link href="/services" className="hover:text-sky-300">All Services</Link></li>
            <li><Link href="/projects" className="hover:text-sky-300">Projects &amp; Case Studies</Link></li>
            <li><Link href="/ai-lab" className="hover:text-sky-300">Interactive AI Lab</Link></li>
            <li><Link href="/blog" className="hover:text-sky-300">Technical Blog</Link></li>
            <li><Link href="/contact" className="hover:text-sky-300">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">Services</h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            {serviceLinks.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="hover:text-sky-300">{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">Direct Contact</h4>
          <ul className="space-y-3 text-xs text-slate-400">
            <li>
              <a href="mailto:paymannahavandi69@gmail.com" className="hover:text-sky-300 break-all">
                paymannahavandi69@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/payman-nahavandi-4170a7458"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-300"
              >
                LinkedIn Profile
              </a>
            </li>
            <li>
              <a
                href="https://github.com/paymannahavandi69-dotcom"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sky-300"
              >
                GitHub Repository
              </a>
            </li>
            <li><Link href="/privacy" className="hover:text-slate-200">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-slate-200">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 px-4 sm:px-6 py-5 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div>© {year} WebCreative. All rights reserved.</div>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-300 transition"
        >
          <ArrowUp className="w-3.5 h-3.5" /> Back to Top
        </button>
      </div>
    </footer>
  );
}
