"use client";

import { useState, type FormEvent } from "react";
import { Send, Mail, CheckCircle2, AlertTriangle } from "lucide-react";

const SERVICE_OPTIONS = [
  "Multi-Agent AI Systems (CrewAI)",
  "RAG Systems & AI Chatbots",
  "Document AI & OCR",
  "Voice AI Development",
  "Backend Development (FastAPI)",
  "AI Automation & Web Scraping",
  "Full Project Consultation"
];

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "unconfigured" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim() || !email.trim() || !description.trim()) {
      setErrorMsg("Please fill in your name, email address, and project description.");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          company,
          service,
          budget,
          description,
          website: honeypot
        })
      });

      const data = await res.json();

      if (res.ok && data.sent) {
        setStatus("sent");
      } else if (res.ok && data.configured === false) {
        setStatus("unconfigured");
      } else {
        setErrorMsg(data.error || "Could not send message. Please use direct email.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error while submitting form.");
      setStatus("error");
    }
  }

  const mailtoBody = encodeURIComponent(
    "Name: " +
      fullName +
      "\nEmail: " +
      email +
      "\nCompany: " +
      company +
      "\nService: " +
      service +
      "\nBudget: " +
      budget +
      "\n\n" +
      description
  );

  const mailtoHref =
    "mailto:paymannahavandi69@gmail.com?subject=" +
    encodeURIComponent("Project Inquiry: " + service) +
    "&body=" +
    mailtoBody;

  return (
    <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-6 sm:p-8 space-y-5">
      <input
        type="text"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Full Name *
          </label>
          <input
            required
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl bg-[#040816] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Email Address *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-[#040816] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Company Name (Optional)
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full rounded-xl bg-[#040816] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            placeholder="Company or organization"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Budget (Optional)
          </label>
          <input
            type="text"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl bg-[#040816] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            placeholder="e.g. 5,000 - 15,000 NOK / USD"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
          Service Required
        </label>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full rounded-xl bg-[#040816] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
          Project Description *
        </label>
        <textarea
          required
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl bg-[#040816] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
          placeholder="Describe your AI, RAG, multi-agent, OCR, voice, or backend requirements..."
        />
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3.5 py-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0" /> {errorMsg}
        </div>
      )}

      {status === "sent" && (
        <div className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-3.5 py-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> Your inquiry has been sent
          successfully. Payman will reply via email.
        </div>
      )}

      {status === "unconfigured" && (
        <div className="space-y-2 text-xs text-amber-200 bg-amber-500/10 border border-amber-500/30 rounded-xl px-3.5 py-3">
          <div className="font-bold">
            Email delivery is not configured on this server yet.
          </div>
          <p>
            No fake success was shown. To send immediately, use the direct email button below
            or configure SMTP environment variables on your host.
          </p>
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-500/20 border border-amber-400/50 text-white font-bold"
          >
            <Mail className="w-3.5 h-3.5" /> Open Email Client (Prefilled)
          </a>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 shadow-glowPurple disabled:opacity-60"
        >
          <Send className="w-4 h-4" />
          {status === "sending" ? "Submitting..." : "Send Project Inquiry"}
        </button>

        <a
          href={mailtoHref}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold text-sky-200 border border-sky-400/40 hover:border-sky-300 transition"
        >
          <Mail className="w-4 h-4" /> Email Directly
        </a>
      </div>
    </form>
  );
}
