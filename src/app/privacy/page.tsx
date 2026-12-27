import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | WebCreative",
  description:
    "Privacy policy for WebCreative (webcreative.site) describing how contact inquiries and interactive AI Lab requests are handled.",
  alternates: { canonical: "https://webcreative.site/privacy" }
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <h1 className="text-3xl font-extrabold text-white">Privacy Policy</h1>
      <p className="text-xs text-slate-400">Last updated: 2025</p>

      <div className="glass rounded-2xl p-6 space-y-4 text-sm text-slate-300 leading-relaxed">
        <p>
          WebCreative (<strong>https://webcreative.site</strong>), operated by Payman
          Nahavandi, respects visitor privacy. This page explains what information is handled
          when you browse the website, use the Interactive AI Lab, or submit a project inquiry.
        </p>

        <h2 className="text-lg font-bold text-white pt-2">Contact Inquiries</h2>
        <p>
          When you submit the contact form, you provide your name, email address, optional
          company and budget details, selected service, and project description. This
          information is used solely to respond to your inquiry.
        </p>

        <h2 className="text-lg font-bold text-white pt-2">Interactive AI Lab</h2>
        <p>
          Prompts submitted in the AI Lab are sent to the server route to generate responses
          via configured AI providers (such as Groq) or sample mode. Do not submit confidential
          secrets or sensitive personal data in demo prompts.
        </p>

        <h2 className="text-lg font-bold text-white pt-2">Cookies &amp; Analytics</h2>
        <p>
          The site does not require advertising cookies. Any future analytics or search console
          integration will be used solely to understand aggregate site performance.
        </p>

        <h2 className="text-lg font-bold text-white pt-2">Data Requests</h2>
        <p>
          For privacy questions or deletion requests, email{" "}
          <a className="text-sky-300" href="mailto:paymannahavandi69@gmail.com">
            paymannahavandi69@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
