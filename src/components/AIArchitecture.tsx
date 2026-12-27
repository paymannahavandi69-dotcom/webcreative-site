"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Database,
  FileScan,
  Mic,
  Server,
  Workflow,
  ArrowRight,
  Github,
  Linkedin,
  Mail
} from "lucide-react";
import { SERVICES } from "@/data/services";

const CARD_ICONS = {
  "multi-agent-ai": Bot,
  "rag-systems": Database,
  "document-ai-ocr": FileScan,
  "voice-ai": Mic,
  "backend-development": Server,
  "ai-automation": Workflow
} as const;

const SHORT_PORTS: Record<string, string> = {
  "multi-agent-ai": "Agent Mesh",
  "rag-systems": "Vector RAG",
  "document-ai-ocr": "Doc OCR",
  "voice-ai": "Voice AI",
  "backend-development": "FastAPI",
  "ai-automation": "Scraping"
};

interface CablePath {
  slug: string;
  d: string;
  color: string;
  dur: number;
  delay: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export default function AIArchitecture() {
  const dashboardRef = useRef<HTMLDivElement | null>(null);
  const brainRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [paths, setPaths] = useState<CablePath[]>([]);
  const [pulseTick, setPulseTick] = useState(0);

  useEffect(() => {
    function computePaths() {
      const dash = dashboardRef.current;
      const brain = brainRef.current;
      if (!dash || !brain) return;

      const dRect = dash.getBoundingClientRect();
      const bRect = brain.getBoundingClientRect();
      const bcx = bRect.left - dRect.left + bRect.width / 2;
      const bcy = bRect.top - dRect.top + bRect.height / 2;
      const ringRadius = bRect.width * 0.37;
      const isMobile = window.innerWidth < 1024;

      const next: CablePath[] = [];

      SERVICES.forEach((svc, index) => {
        const card = cardRefs.current[svc.slug];
        if (!card) return;
        const kRect = card.getBoundingClientRect();

        let x1 = 0;
        let y1 = 0;
        let x2 = bcx;
        let y2 = bcy;
        let cx1 = 0;
        let cy1 = 0;
        let cx2 = bcx;
        let cy2 = bcy;

        if (isMobile) {
          x1 = kRect.left - dRect.left + kRect.width / 2;
          y1 = kRect.top - dRect.top;
          const side = index % 2 === 0 ? -1 : 1;
          x2 = bcx + side * ringRadius * 0.62;
          y2 = bcy + ringRadius * 0.78;
          const midY = (y1 + y2) / 2;
          cx1 = x1;
          cy1 = midY;
          cx2 = x2;
          cy2 = midY;
        } else {
          const isLeft = index < 3;
          x1 = isLeft ? kRect.right - dRect.left : kRect.left - dRect.left;
          y1 = kRect.top - dRect.top + kRect.height / 2;

          const kcx = kRect.left - dRect.left + kRect.width / 2;
          const kcy = kRect.top - dRect.top + kRect.height / 2;
          const angle = Math.atan2(kcy - bcy, kcx - bcx);

          x2 = bcx + Math.cos(angle) * ringRadius;
          y2 = bcy + Math.sin(angle) * ringRadius;

          const pull = isLeft ? 68 : -68;
          cx1 = x1 + pull;
          cy1 = y1;
          cx2 = x2 - pull * 0.85;
          cy2 = y2;
        }

        const d =
          "M " +
          x1.toFixed(1) +
          " " +
          y1.toFixed(1) +
          " C " +
          cx1.toFixed(1) +
          " " +
          cy1.toFixed(1) +
          ", " +
          cx2.toFixed(1) +
          " " +
          cy2.toFixed(1) +
          ", " +
          x2.toFixed(1) +
          " " +
          y2.toFixed(1);

        next.push({
          slug: svc.slug,
          d,
          color: svc.hex,
          dur: 2.3 + index * 0.28,
          delay: index * 0.22,
          x1,
          y1,
          x2,
          y2
        });
      });

      setPaths(next);
    }

    computePaths();
    const ro = new ResizeObserver(computePaths);
    if (dashboardRef.current) ro.observe(dashboardRef.current);
    window.addEventListener("resize", computePaths);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", computePaths);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const t = setInterval(() => setPulseTick((n) => n + 1), 1600);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="w-full px-3 sm:px-6 py-6">
      <div
        ref={dashboardRef}
        className="relative max-w-[1400px] mx-auto rounded-3xl p-3 sm:p-4 border border-sky-400/20 overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, rgba(6,10,26,0.97) 0%, rgba(3,5,15,0.99) 100%)",
          boxShadow:
            "0 0 60px rgba(56,189,248,0.1), 0 0 90px rgba(168,85,247,0.12), inset 0 0 40px rgba(2,6,23,0.95)"
        }}
      >
        {/* SVG NEON LIGHT CABLES */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
          aria-hidden="true"
        >
          <defs>
            {SERVICES.map((s) => (
              <filter
                key={s.slug}
                id={"glow-" + s.slug}
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur stdDeviation="2.6" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            ))}
          </defs>

          {paths.map((p) => (
            <g key={p.slug}>
              {/* Dark outer cable */}
              <path
                d={p.d}
                fill="none"
                stroke="#020617"
                strokeWidth="7.5"
                strokeOpacity="0.92"
                strokeLinecap="round"
              />
              {/* Neon glow sheath */}
              <path
                d={p.d}
                fill="none"
                stroke={p.color}
                strokeWidth="3.6"
                strokeOpacity="0.34"
                strokeLinecap="round"
              />
              {/* Crisp inner wire */}
              <path
                d={p.d}
                fill="none"
                stroke={p.color}
                strokeWidth="1.6"
                strokeOpacity="0.9"
                strokeLinecap="round"
              />
              {/* Animated light pulse */}
              <path
                className="cable-pulse"
                d={p.d}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="18 170"
                filter={"url(#glow-" + p.slug + ")"}
                style={{
                  animation: "dashTravel " + p.dur + "s linear infinite",
                  animationDelay: p.delay + "s"
                }}
              />
              {/* Forward glowing data orb (card -> AI) */}
              <circle
                r="3.4"
                fill={p.color}
                filter={"url(#glow-" + p.slug + ")"}
              >
                <animateMotion
                  dur={p.dur + "s"}
                  begin={p.delay + "s"}
                  repeatCount="indefinite"
                  path={p.d}
                />
              </circle>
              {/* Reverse subtle orb (AI -> card) */}
              <circle r="2.2" fill="#ffffff" opacity="0.85">
                <animateMotion
                  dur={p.dur + "s"}
                  begin={p.delay + 1.1 + "s"}
                  repeatCount="indefinite"
                  path={p.d}
                  keyPoints="1;0"
                  keyTimes="0;1"
                  calcMode="linear"
                />
              </circle>
              {/* Card-side connector port */}
              <circle
                cx={p.x1}
                cy={p.y1}
                r="5.5"
                fill={p.color}
                opacity="0.25"
                filter={"url(#glow-" + p.slug + ")"}
              />
              <circle cx={p.x1} cy={p.y1} r="2.6" fill="#ffffff" />
              {/* AI-side connector port */}
              <circle
                cx={p.x2}
                cy={p.y2}
                r="5.5"
                fill={p.color}
                opacity="0.25"
                filter={"url(#glow-" + p.slug + ")"}
              />
              <circle cx={p.x2} cy={p.y2} r="2.6" fill="#ffffff" />
            </g>
          ))}
        </svg>

        {/* TOP BAR INSIDE DASHBOARD */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-2 pb-3 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-400 via-purple-500 to-fuchsia-500 p-[1.5px]">
              <div className="w-full h-full rounded-full bg-[#040816]" />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-[0.2em] text-white">
                PAYMAN // AI ENGINEERING
              </div>
              <div className="text-[9px] tracking-widest text-slate-400 uppercase">
                AI &amp; BACKEND AUTOMATION SYSTEM
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href="https://github.com/paymannahavandi69-dotcom"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-purple-100 bg-indigo-500/15 border border-indigo-400/40 hover:border-sky-400 transition"
            >
              <Github className="w-3 h-3" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/payman-nahavandi-4170a7458"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-purple-100 bg-indigo-500/15 border border-indigo-400/40 hover:border-sky-400 transition"
            >
              <Linkedin className="w-3 h-3" /> LinkedIn
            </a>
            <a
              href="mailto:paymannahavandi69@gmail.com"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-purple-100 bg-indigo-500/15 border border-indigo-400/40 hover:border-sky-400 transition"
            >
              <Mail className="w-3 h-3" /> Email
            </a>
            <span className="px-3 py-1 rounded-full text-[10px] font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-400/35">
              ● ONLINE
            </span>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[195px_1fr_250px] gap-3 pt-3">
          {/* LEFT SIDEBAR */}
          <aside className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/70 border border-indigo-400/25">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-xs font-extrabold text-white border border-purple-300/70 shadow-[0_0_12px_rgba(168,85,247,0.45)]">
                P
              </div>
              <div>
                <div className="text-[11px] font-extrabold text-white">Payman</div>
                <div className="text-[8.5px] text-slate-400">AI &amp; Backend Dev</div>
                <div className="text-[8px] text-emerald-400">● Available</div>
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/50 border border-indigo-400/20 p-2 flex flex-col gap-1.5">
              {SERVICES.map((svc, i) => (
                <Link
                  key={svc.slug}
                  href={"/services/" + svc.slug}
                  className={
                    "flex items-center justify-between px-2.5 py-2 rounded-lg text-[10px] font-semibold transition " +
                    (i === 0
                      ? "bg-gradient-to-r from-indigo-500/30 to-purple-500/20 border border-purple-400/50 text-white"
                      : "bg-slate-900/40 text-slate-300 hover:bg-purple-500/15 hover:text-white border border-transparent")
                  }
                >
                  <span className="truncate">{svc.title}</span>
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: svc.hex }}
                  />
                </Link>
              ))}
            </div>
          </aside>

          {/* CENTER WORKSPACE */}
          <main className="flex flex-col gap-3 min-w-0">
            <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_255px_1fr] gap-5 items-center py-2">
              {/* LEFT 3 CARDS */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                {SERVICES.slice(0, 3).map((svc) => (
                  <ServiceCard
                    key={svc.slug}
                    svc={svc}
                    cardRef={(el) => {
                      cardRefs.current[svc.slug] = el;
                    }}
                  />
                ))}
              </div>

              {/* CENTRAL GORGEOUS AI CORE */}
              <div className="flex flex-col items-center justify-center order-first lg:order-none">
                <div
                  ref={brainRef}
                  className="relative w-[235px] h-[235px] flex items-center justify-center"
                >
                  {/* Controlled subtle aura (no white burnout) */}
                  <div
                    className="core-halo absolute inset-6 rounded-full blur-2xl opacity-55"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(168,85,247,0.42) 0%, rgba(56,189,248,0.24) 50%, transparent 72%)"
                    }}
                  />

                  <svg
                    viewBox="0 0 260 260"
                    className="absolute inset-0 w-full h-full brain-float"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="aiRingOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="50%" stopColor="#c084fc" />
                        <stop offset="100%" stopColor="#e879f9" />
                      </linearGradient>
                      <linearGradient id="aiTextGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="52%" stopColor="#7dd3fc" />
                        <stop offset="100%" stopColor="#c084fc" />
                      </linearGradient>
                      <radialGradient id="aiDiscBg" cx="50%" cy="45%" r="55%">
                        <stop offset="0%" stopColor="#111c4a" />
                        <stop offset="60%" stopColor="#060b22" />
                        <stop offset="100%" stopColor="#02040f" />
                      </radialGradient>
                      <filter id="aiTextGlow" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="2.6" result="b" />
                        <feMerge>
                          <feMergeNode in="b" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Orbit dashed ring */}
                    <circle
                      cx="130"
                      cy="130"
                      r="118"
                      fill="none"
                      stroke="url(#aiRingOuter)"
                      strokeWidth="1.1"
                      strokeDasharray="12 8"
                      opacity="0.65"
                    />
                    <circle
                      cx="130"
                      cy="130"
                      r="104"
                      fill="none"
                      stroke="#818cf8"
                      strokeWidth="1"
                      strokeDasharray="30 16"
                      opacity="0.45"
                    />

                    {/* Tick marks around perimeter */}
                    <g stroke="#7dd3fc" strokeWidth="1.2" opacity="0.55">
                      <line x1="130" y1="10" x2="130" y2="20" />
                      <line x1="130" y1="240" x2="130" y2="250" />
                      <line x1="10" y1="130" x2="20" y2="130" />
                      <line x1="240" y1="130" x2="250" y2="130" />
                    </g>

                    {/* Main dark core disc */}
                    <circle
                      cx="130"
                      cy="130"
                      r="88"
                      fill="url(#aiDiscBg)"
                      stroke="url(#aiRingOuter)"
                      strokeWidth="3.4"
                    />
                    <circle
                      cx="130"
                      cy="130"
                      r="78"
                      fill="none"
                      stroke="rgba(125,211,252,0.38)"
                      strokeWidth="1.2"
                    />

                    {/* Inner subtle circuit arcs */}
                    <path
                      d="M62 130 A68 68 0 0 1 130 62"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      opacity="0.75"
                    />
                    <path
                      d="M198 130 A68 68 0 0 1 130 198"
                      fill="none"
                      stroke="#c084fc"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      opacity="0.75"
                    />

                    {/* Gorgeous AI Typography */}
                    <text
                      x="130"
                      y="146"
                      textAnchor="middle"
                      fontSize="66"
                      fontWeight="900"
                      fontFamily="system-ui, -apple-system, Segoe UI, sans-serif"
                      letterSpacing="3"
                      fill="url(#aiTextGrad)"
                      filter="url(#aiTextGlow)"
                    >
                      AI
                    </text>
                    <text
                      x="130"
                      y="146"
                      textAnchor="middle"
                      fontSize="66"
                      fontWeight="900"
                      fontFamily="system-ui, -apple-system, Segoe UI, sans-serif"
                      letterSpacing="3"
                      fill="#f8fafc"
                      opacity="0.92"
                    >
                      AI
                    </text>

                    {/* Subtle bottom label inside ring */}
                    <text
                      x="130"
                      y="174"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      letterSpacing="2.2"
                      fill="#7dd3fc"
                    >
                      AI ENGINE
                    </text>

                    {/* Pulse ring on tick */}
                    <circle
                      key={pulseTick}
                      cx="130"
                      cy="130"
                      r="96"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="1.2"
                      opacity="0.3"
                    />
                  </svg>
                </div>

                <div className="mt-1 text-center px-3 py-1 rounded-full bg-[#060b20]/90 border border-purple-400/35">
                  <span className="text-[9.5px] font-semibold text-sky-300 tracking-wide">
                    Intelligent Automation Core
                  </span>
                </div>
              </div>

              {/* RIGHT 3 CARDS */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                {SERVICES.slice(3, 6).map((svc) => (
                  <ServiceCard
                    key={svc.slug}
                    svc={svc}
                    cardRef={(el) => {
                      cardRefs.current[svc.slug] = el;
                    }}
                  />
                ))}
              </div>
            </div>

            {/* BOTTOM OVERVIEW STRIP */}
            <div className="rounded-xl bg-slate-900/70 border border-indigo-400/20 p-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { l: "Backend API", v: "FastAPI", p: "● JWT + Streamlit" },
                { l: "Database ORM", v: "SQLAlchemy", p: "● SQLite + Auth" },
                { l: "Knowledge AI", v: "RAG + Groq", p: "● Vector DB" },
                { l: "Multi-Agent", v: "CrewAI", p: "● 4-Layer + Guardrails" }
              ].map((item) => (
                <div
                  key={item.l}
                  className="rounded-lg bg-[#050918] border border-indigo-400/20 p-2 text-center"
                >
                  <div className="text-[8px] text-slate-400">{item.l}</div>
                  <div className="text-[11px] font-extrabold text-white">{item.v}</div>
                  <div className="text-[8px] text-emerald-400">{item.p}</div>
                </div>
              ))}
            </div>
          </main>

          {/* RIGHT PANEL */}
          <aside className="flex flex-col gap-2.5">
            <div className="rounded-xl bg-slate-900/70 border border-indigo-400/20 p-3">
              <div className="text-[9px] font-extrabold tracking-widest text-indigo-300 uppercase mb-2">
                Pipeline Automation
              </div>
              {[
                { t: "GitHub Scraping Project", d: "Playwright + BS4 to RAG", b: "BS4" },
                { t: "SQLite + SQLAlchemy", d: "Users, Files & History", b: "ORM" },
                { t: "Final Multi-Agent Project", d: "4-Layer Crew + Guardrails", b: "Crew" },
                { t: "Docker & Render Deploy", d: "Security + Bug Fixing", b: "Cloud" }
              ].map((item) => (
                <div
                  key={item.t}
                  className="flex items-center justify-between gap-2 p-2 mt-1.5 rounded-lg bg-[#050918] border border-indigo-400/15"
                >
                  <div>
                    <div className="text-[9.5px] font-bold text-white">{item.t}</div>
                    <div className="text-[8px] text-slate-400">{item.d}</div>
                  </div>
                  <span className="text-[7.5px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 border border-purple-400/40 text-purple-200">
                    {item.b}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-slate-900/70 border border-indigo-400/20 p-3">
              <div className="text-[9px] font-extrabold tracking-widest text-indigo-300 uppercase mb-2">
                AI Interface Hub
              </div>
              <div className="flex gap-1.5 text-[8px] mb-2">
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/40 text-indigo-200">
                  Streamlit
                </span>
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/40 text-indigo-200">
                  FastAPI
                </span>
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/40 text-indigo-200">
                  JWT
                </span>
              </div>
              <div className="space-y-1.5 text-[8.5px]">
                <div className="p-2 rounded-lg bg-purple-500/15 border border-purple-400/30 text-purple-100">
                  Scraped docs embedded into Vector DB!
                </div>
                <div className="p-2 rounded-lg bg-slate-800/80 border border-slate-600/40 text-slate-300">
                  Run CrewAI 4-layer crew on uploaded repo.
                </div>
                <div className="p-2 rounded-lg bg-purple-500/15 border border-purple-400/30 text-purple-100">
                  Completed with Guardrails &amp; Memory.
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/70 border border-indigo-400/20 p-3">
              <div className="text-[9px] font-extrabold tracking-widest text-indigo-300 uppercase mb-2">
                Core Proficiency
              </div>
              {[
                { n: "RAG + LangChain / Groq", w: "96%", g: "linear-gradient(90deg,#38bdf8,#a855f7)" },
                { n: "CrewAI Multi-Agent", w: "94%", g: "linear-gradient(90deg,#c084fc,#ec4899)" },
                { n: "FastAPI + Docker + Render", w: "92%", g: "linear-gradient(90deg,#818cf8,#34d399)" }
              ].map((p) => (
                <div key={p.n} className="mt-2">
                  <div className="flex justify-between text-[8.5px] text-slate-300">
                    <span>{p.n}</span>
                    <span>{p.w}</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full rounded-full"
                      style={{ width: p.w, background: p.g }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* FOOTER STACK BAR */}
        <div className="relative z-10 mt-3 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 px-2 text-[9px] text-slate-300">
          <span className="font-extrabold tracking-widest text-slate-400 uppercase">
            Verified Stack
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <span>🐍 Python / OOP</span>
            <span>⚡ FastAPI / JWT</span>
            <span>🔗 LangChain / Groq</span>
            <span>🧠 RAG / Vector DB</span>
            <span>🤖 CrewAI 4-Layer</span>
            <span>🕷️ Playwright / BS4</span>
            <span>🐳 Docker / Render</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  svc,
  cardRef
}: {
  svc: (typeof SERVICES)[number];
  cardRef: (el: HTMLAnchorElement | null) => void;
}) {
  const Icon = CARD_ICONS[svc.slug as keyof typeof CARD_ICONS] || Bot;
  const portText = SHORT_PORTS[svc.slug] || svc.portLabel;

  return (
    <Link
      ref={cardRef}
      href={"/services/" + svc.slug}
      className="group block rounded-xl p-[1px] transition-transform duration-300 hover:-translate-y-1"
      style={{
        background:
          "linear-gradient(135deg, " + svc.hex + "88, rgba(15,23,42,0.55))"
      }}
    >
      <div className="rounded-xl bg-[#060a1a]/95 p-3 h-full flex flex-col justify-between border border-white/5">
        <div>
          <div className="flex items-center justify-between gap-1.5 mb-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center border shrink-0"
              style={{
                backgroundColor: svc.hex + "1f",
                borderColor: svc.hex + "66",
                color: svc.hex
              }}
            >
              <Icon className="w-4 h-4" />
            </div>
            <span
              className="text-[7.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border whitespace-nowrap"
              style={{
                color: svc.hex,
                borderColor: svc.hex + "55",
                backgroundColor: svc.hex + "14"
              }}
            >
              {portText}
            </span>
          </div>

          <div className="text-xs font-bold text-white group-hover:text-sky-200">
            {svc.title}
          </div>
          <div className="text-[8.8px] font-semibold text-slate-400 mt-0.5">
            {svc.subtitle}
          </div>
          <p className="text-[9.5px] text-slate-400 leading-relaxed mt-1">
            {svc.shortDesc}
          </p>
        </div>

        <div
          className="mt-2.5 inline-flex items-center gap-1 text-[9.5px] font-bold"
          style={{ color: svc.hex }}
        >
          Explore Solution <ArrowRight className="w-3 h-3" />
        </div>
      </div>
    </Link>
  );
}
