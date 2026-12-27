"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Send, Sparkles, ArrowRight } from "lucide-react";

const QUICK_QUESTIONS = [
  "Which service should I choose?",
  "What should I write in Project Description?",
  "Is budget required?",
  "What happens after I submit the form?"
];

export default function ContactFormAiHelper() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  async function ask(q?: string) {
    const prompt = (q ?? question).trim();
    if (!prompt) return;
    setLoading(true);
    setAnswer("");
    setNote("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demo: "site_assistant", prompt })
      });

      const data = await res.json();
      if (!res.ok) {
        setNote(data.error || "Request failed. Please use direct email.");
        return;
      }

      setAnswer(data.output || "");

      if (data.mode === "sample") {
        setNote("Sample Mode (GROQ_API_KEY not configured on server).");
      } else if (data.mode === "guardrail") {
        setNote(
          "Scope guardrail active: answers are limited to WebCreative services and this contact form."
        );
      } else {
        setNote(
          "Live answer via Groq (" + (data.model || "openai/gpt-oss-20b") + ")."
        );
      }
    } catch {
      setNote("Could not reach AI assistant. Please use direct email.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    ask();
  }

  return (
    <div className="glass rounded-2xl p-5 space-y-3">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-sky-400" />
        <h2 className="text-sm font-bold text-white">
          AI Form &amp; Services Assistant
        </h2>
      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed">
        Ask how to fill this form or which service fits your project. Answers are
        strictly scoped to WebCreative services, portfolio, and this contact form.
      </p>

      <div className="flex flex-wrap gap-1.5">
        {QUICK_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => {
              setQuestion(q);
              ask(q);
            }}
            className="text-[10px] px-2.5 py-1 rounded-lg bg-[#050918] border border-indigo-400/25 text-slate-200 hover:border-sky-400/50 transition text-left"
          >
            {q}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about services or this form..."
          className="flex-1 rounded-xl bg-[#040816] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-3 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 disabled:opacity-60"
          aria-label="Ask AI assistant"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

      {note && (
        <div className="text-[10px] text-amber-300/90 bg-amber-500/10 border border-amber-500/30 rounded-lg px-2.5 py-1.5">
          {note}
        </div>
      )}

      {answer && (
        <div className="rounded-xl bg-[#030612] border border-sky-500/25 p-3 text-[11px] text-slate-200 whitespace-pre-wrap leading-relaxed">
          {answer}
        </div>
      )}

      <Link
        href="/ai-lab"
        className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-300 hover:text-white"
      >
        Open full Interactive AI Lab <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  );
}
