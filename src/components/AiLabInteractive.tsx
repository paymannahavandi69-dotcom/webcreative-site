"use client";

import { useState } from "react";
import { Send, Mic, FileText, Bot, Search, ShieldCheck, Sparkles } from "lucide-react";

type DemoKey = "chat" | "rag" | "agents" | "scrape" | "invoice" | "voice";

const DEMOS: { key: DemoKey; title: string; desc: string; icon: typeof Bot }[] = [
  {
    key: "chat",
    title: "Site & Services AI",
    desc: "Scoped answers about WebCreative services, portfolio & contact form.",
    icon: Bot
  },
  {
    key: "rag",
    title: "RAG Document Assistant",
    desc: "Ground answers in pasted context chunks.",
    icon: Search
  },
  {
    key: "agents",
    title: "4-Agent Research Crew",
    desc: "Researcher → Analyst → Strategist → Reviewer (Site & AI services scope).",
    icon: Sparkles
  },
  {
    key: "scrape",
    title: "Web Scraping Demo",
    desc: "Structured extraction plan from a URL or page.",
    icon: FileText
  },
  {
    key: "invoice",
    title: "AI Invoice Processing",
    desc: "Extract structured JSON invoice fields.",
    icon: ShieldCheck
  },
  {
    key: "voice",
    title: "Voice AI Assistant",
    desc: "Browser speech recognition & synthesis (EN / NO).",
    icon: Mic
  }
];

interface SpeechRecognitionEventLike {
  results?: { [index: number]: { [index: number]: { transcript: string } } };
}

interface SpeechRecognitionLike {
  lang: string;
  onresult: (event: SpeechRecognitionEventLike) => void;
  start: () => void;
}

export default function AiLabInteractive() {
  const [active, setActive] = useState<DemoKey>("chat");
  const [input, setInput] = useState("");
  const [context, setContext] = useState(
    "WebCreative builds production RAG systems with ChromaDB and FastAPI. Multi-agent crews use CrewAI with guardrails."
  );
  const [result, setResult] = useState("");
  const [modeNote, setModeNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [voiceLang, setVoiceLang] = useState("nb-NO");

  async function runDemo() {
    setLoading(true);
    setResult("");
    setModeNote("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          demo: active,
          prompt: input || "What services does WebCreative offer?",
          context
        })
      });

      const data = await res.json();
      setResult(data.output || "");

      if (data.mode === "sample") {
        setModeNote(
          "Sample Mode active (GROQ_API_KEY not configured on server). Add GROQ_API_KEY in .env.local for live Groq inference."
        );
      } else if (data.mode === "guardrail") {
        setModeNote(
          "Guardrail triggered — requests are checked for scope (WebCreative services/site only), safety, and grounding."
        );
      } else {
        setModeNote(
          "Live response via Groq (" +
            (data.model || "openai/gpt-oss-20b") +
            ")" +
            (data.agents ? " · " + data.agents + "-Agent Sequential Pipeline" : "") +
            "."
        );
      }
    } catch {
      setModeNote("Request failed. Please check server logs or try again.");
    } finally {
      setLoading(false);
    }
  }

  function startVoice() {
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      speechSynthesis?: SpeechSynthesis;
    };

    const SpeechRecognition = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setModeNote(
        "Browser Speech Recognition is not available in this browser. You can still type text or use the Streamlit Voice demo."
      );
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = voiceLang;

    rec.onresult = (event: SpeechRecognitionEventLike) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      setInput(transcript);

      if ("speechSynthesis" in window) {
        const utter = new SpeechSynthesisUtterance(
          "Voice input captured: " + transcript
        );
        utter.lang = voiceLang;
        window.speechSynthesis.speak(utter);
      }
    };

    rec.start();
    setModeNote("Listening in " + voiceLang + "...");
  }

  return (
    <div className="glass-strong rounded-2xl p-5 sm:p-7">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6">
        {DEMOS.map((d) => {
          const Icon = d.icon;
          const isActive = active === d.key;

          return (
            <button
              key={d.key}
              type="button"
              onClick={() => {
                setActive(d.key);
                setResult("");
                setModeNote("");
              }}
              className={
                "p-3 rounded-xl border text-left transition " +
                (isActive
                  ? "bg-purple-500/20 border-purple-400 text-white shadow-glowPurple"
                  : "bg-white/5 border-white/10 text-slate-300 hover:border-sky-400/50")
              }
            >
              <Icon className="w-4 h-4 mb-1.5 text-sky-300" />
              <div className="text-xs font-bold leading-tight">{d.title}</div>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {active === "rag" && (
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Knowledge Context (Chunks)
            </label>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={3}
              className="w-full rounded-xl bg-[#040816] border border-white/10 p-3 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            {active === "invoice"
              ? "Paste Raw Invoice Text / OCR Output"
              : active === "scrape"
              ? "Target URL or Page Content"
              : active === "agents"
              ? "Research Topic or URL to Analyze (WebCreative services & AI/backend scope)"
              : "Your Prompt / Question"}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={3}
            placeholder={
              active === "invoice"
                ? "Invoice #1042, Vendor: NordTech AS, Date: 2025-02-14, Subtotal 12500 NOK, VAT 25% 3125 NOK, Total 15625 NOK"
                : active === "scrape"
                ? "https://github.com/paymannahavandi69-dotcom or sample documentation page"
                : active === "agents"
                ? "Research the best architecture for RAG with ChromaDB vs SQLite for a Norwegian customer support bot and how WebCreative services fit."
                : "Ask about WebCreative services (RAG, CrewAI, Document AI, Voice AI, FastAPI) or how to fill the Contact form..."
            }
            className="w-full rounded-xl bg-[#040816] border border-white/10 p-3 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={runDemo}
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 shadow-glowPurple disabled:opacity-60"
          >
            <Send className="w-3.5 h-3.5" />
            {loading ? "Running..." : "Run Demo"}
          </button>

          {active === "voice" && (
            <>
              <select
                value={voiceLang}
                onChange={(e) => setVoiceLang(e.target.value)}
                className="rounded-lg bg-[#040816] border border-white/10 px-3 py-2 text-xs text-slate-200"
              >
                <option value="nb-NO">Norwegian (nb-NO)</option>
                <option value="en-US">English (en-US)</option>
              </select>

              <button
                type="button"
                onClick={startVoice}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-sky-200 border border-sky-400/50 bg-sky-500/10"
              >
                <Mic className="w-3.5 h-3.5" /> Start Mic
              </button>
            </>
          )}
        </div>

        {modeNote && (
          <div className="text-[11px] text-amber-300/90 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-2">
            {modeNote}
          </div>
        )}

        {result && (
          <div className="rounded-xl bg-[#030612] border border-sky-500/30 p-4">
            <div className="text-[10px] uppercase tracking-widest text-sky-400 font-bold mb-2">
              Demo Output
            </div>
            <pre className="text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
              {result}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
