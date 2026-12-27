import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | WebCreative",
  description:
    "Terms of service for WebCreative AI development and backend engineering services.",
  alternates: { canonical: "https://webcreative.site/terms" }
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <h1 className="text-3xl font-extrabold text-white">Terms of Service</h1>
      <p className="text-xs text-slate-400">Last updated: 2025</p>

      <div className="glass rounded-2xl p-6 space-y-4 text-sm text-slate-300 leading-relaxed">
        <p>
          By accessing <strong>https://webcreative.site</strong> or engaging WebCreative for
          software and AI engineering services, you agree to the terms outlined here.
        </p>

        <h2 className="text-lg font-bold text-white pt-2">Services</h2>
        <p>
          WebCreative provides custom software development services including RAG systems,
          multi-agent AI workflows, Document AI, Voice AI, FastAPI backends, and automation.
          Specific deliverables, timelines, and fees are defined in individual project
          proposals.
        </p>

        <h2 className="text-lg font-bold text-white pt-2">Demo &amp; Website Content</h2>
        <p>
          Interactive AI Lab demos are provided for capability demonstration. AI outputs should
          be evaluated appropriately for your use case. No guaranteed ranking or specific
          business revenue outcome is promised.
        </p>

        <h2 className="text-lg font-bold text-white pt-2">Intellectual Property</h2>
        <p>
          Unless otherwise agreed in writing, project ownership and licensing terms are
          established per project agreement.
        </p>

        <h2 className="text-lg font-bold text-white pt-2">Contact</h2>
        <p>
          Questions regarding these terms may be sent to{" "}
          <a className="text-sky-300" href="mailto:paymannahavandi69@gmail.com">
            paymannahavandi69@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
