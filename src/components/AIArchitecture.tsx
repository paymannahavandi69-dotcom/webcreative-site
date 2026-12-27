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
  Mail,
  Sparkles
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
  const desktopCardRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const mobileCardRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [paths, setPaths] = useState<CablePath[]>([]);
  const [pulseTick, setPulseTick] = useState(0);
  const [profileOk, setProfileOk] = useState(true);
  const [aiImgOk, setAiImgOk] = useState(true);

  useEffect(() => {
    function computePaths() {
      const dash = dashboardRef.current;
      const brain = brainRef.current;
      if (!dash || !brain) return;

      const dRect = dash.getBoundingClientRect();
      const bRect = brain.getBoundingClientRect();
      if (bRect.width === 0) return;

      const bcx = bRect.left - dRect.left + bRect.width / 2;
      const bcy = bRect.top - dRect.top + bRect.height / 2;
      const ringRadius = bRect.width * 0.39;
      const isMobile = window.innerWidth < 1024;
      const refMap = isMobile ? mobileCardRefs.current : desktopCardRefs.current;

      const next: CablePath[] = [];

      SERVICES.forEach((svc, index) => {
        const card = refMap[svc.slug];
        if (!card) return;
        const kRect = card.getBoundingClientRect();
        if (kRect.width === 0 || kRect.height === 0) return;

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
          x2 = bcx + side * ringRadius * 0.55;
          y2 = bRect.bottom - dRect.top - 6;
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

          const pull = isLeft ? 66 : -66;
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
    <section className="w-full px-2 sm:px-6 py-4 sm:py-6">
      <div
        ref={dashboardRef}
        className="relative max-w-[1400px] mx-auto rounded-2xl sm:rounded-3xl p-3 sm:p-4 border border-sky-400/20 overflow-hidden"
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
              <path
                d={p.d}
                fill="none"
                stroke="#020617"
                strokeWidth="7"
                strokeOpacity="0.92"
                strokeLinecap="round"
              />
              <path
                d={p.d}
                fill="none"
                stroke={p.color}
                strokeWidth="3.2"
                strokeOpacity="0.34"
                strokeLinecap="round"
              />
              <path
                d={p.d}
                fill="none"
                stroke={p.color}
                strokeWidth="1.5"
                strokeOpacity="0.9"
                strokeLinecap="round"
              />
              <path
                className="cable-pulse"
                d={p.d}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeDasharray="18 170"
                filter={"url(#glow-" + p.slug + ")"}
                style={{
                  animation: "dashTravel " + p.dur + "s linear infinite",
                  animationDelay: p.delay + "s"
                }}
              />
              <circle
                r="3.2"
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
              <circle
                cx={p.x1}
                cy={p.y1}
                r="4.8"
                fill={p.color}
                opacity="0.25"
                filter={"url(#glow-" + p.slug + ")"}
              />
              <circle cx={p.x1} cy={p.y1} r="2.2" fill="#ffffff" />
              <circle
                cx={p.x2}
                cy={p.y2}
                r="4.8"
                fill={p.color}
                opacity="0.25"
                filter={"url(#glow-" + p.slug + ")"}
              />
              <circle cx={p.x2} cy={p.y2} r="2.2" fill="#ffffff" />
            </g>
          ))}
        </svg>

        {/* TOP BAR INSIDE DASHBOARD */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 px-1 pb-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-sky-400 via-purple-500 to-fuchsia-500 p-[1.5px]">
              <div className="w-full h-full rounded-full bg-[#040816]" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-extrabold tracking-[0.18em] text-white">
                PAYMAN // AI ENGINEERING
              </div>
              <div className="text-[8px] sm:text-[9px] tracking-widest text-slate-400 uppercase">
                AI &amp; BACKEND AUTOMATION SYSTEM
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <Link
              href="/ai-lab"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 border border-sky-400/40"
            >
              <Sparkles className="w-3 h-3" /> AI Lab
            </Link>
            <a
              href="https://github.com/paymannahavandi69-dotcom"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-purple-100 bg-indigo-500/15 border border-indigo-400/40"
            >
              <Github className="w-3 h-3" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/payman-nahavandi-4170a7458"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-purple-100 bg-indigo-500/15 border border-indigo-400/40"
            >
              <Linkedin className="w-3 h-3" /> LinkedIn
            </a>
            <a
              href="mailto:paymannahavandi69@gmail.com"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-purple-100 bg-indigo-500/15 border border-indigo-400/40"
            >
              <Mail className="w-3 h-3" /> Email
            </a>
            <span className="px-2.5 py-1 rounded-full text-[9.5px] font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-400/35">
              ● ONLINE
            </span>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[195px_1fr_250px] gap-3 pt-3">
          {/* LEFT SIDEBAR (Desktop only) */}
          <aside className="hidden lg:flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/70 border border-indigo-400/25">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-xs font-extrabold text-white border border-purple-300/70 shadow-[0_0_12px_rgba(168,85,247,0.45)] shrink-0">
                {profileOk ? (
                  <img
                    src="/profile.jpg"
                    alt="Payman Nahavandi"
                    className="w-full h-full object-cover"
                    onError={() => setProfileOk(false)}
                  />
                ) : (
                  "P"
                )}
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
            {/* MOBILE ONLY COMPACT PROFILE ROW */}
            <div className="lg:hidden flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900/70 border border-indigo-400/25">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full overflow-hidden bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-xs font-extrabold text-white border border-purple-300/70 shrink-0">
                  {profileOk ? (
                    <img
                      src="/profile.jpg"
                      alt="Payman Nahavandi"
                      className="w-full h-full object-cover"
                      onError={() => setProfileOk(false)}
                    />
                  ) : (
                    "P"
                  )}
                </div>
                <div>
                  <div className="text-xs font-extrabold text-white">Payman Nahavandi</div>
                  <div className="text-[9.5px] text-slate-400">
                    AI &amp; Backend Engineer · Available
                  </div>
                </div>
              </div>
              <Link
                href="/ai-lab"
                className="px-3 py-1.5 rounded-full text-[10px] font-bold text-sky-200 border border-sky-400/40 bg-sky-500/10"
              >
                AI Lab →
              </Link>
            </div>

            {/* AI CORE + 6 CARDS */}
            <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_255px_1fr] gap-4 lg:gap-5 items-center py-1">
              {/* DESKTOP LEFT 3 CARDS */}
              <div className="hidden lg:grid lg:grid-cols-1 gap-3">
                {SERVICES.slice(0, 3).map((svc) => (
                  <ServiceCard
                    key={svc.slug}
                    svc={svc}
                    cardRef={(el) => {
                      desktopCardRefs.current[svc.slug] = el;
                    }}
                  />
                ))}
              </div>

              {/* CENTRAL AI CORE */}
              <div className="flex flex-col items-center justify-center order-1 lg:order-none">
                <div
                  ref={brainRef}
                  className="relative w-[200px] h-[200px] sm:w-[235px] sm:h-[235px] flex items-center justify-center"
                >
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
                      <clipPath id="aiImgClip">
                        <circle cx="130" cy="130" r="86" />
                      </clipPath>
                    </defs>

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

                    <circle
                      cx="130"
                      cy="130"
                      r="88"
                      fill="url(#aiDiscBg)"
                      stroke="url(#aiRingOuter)"
                      strokeWidth="3.4"
                    />

                    {aiImgOk ? (
                      <image
                        href="/ai-core.jpg"
                        x="44"
                        y="44"
                        width="172"
                        height="172"
                        preserveAspectRatio="xMidYMid slice"
                        clipPath="url(#aiImgClip)"
                        onError={() => setAiImgOk(false)}
                      />
                    ) : (
                      <>
                        <text
                          x="130"
                          y="146"
                          textAnchor="middle"
                          fontSize="62"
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
                          fontSize="62"
                          fontWeight="900"
                          fontFamily="system-ui, -apple-system, Segoe UI, sans-serif"
                          letterSpacing="3"
                          fill="#f8fafc"
                          opacity="0.92"
                        >
                          AI
                        </text>
                      </>
                    )}

                    <circle
                      cx="130"
                      cy="130"
                      r="88"
                      fill="none"
                      stroke="url(#aiRingOuter)"
                      strokeWidth="3.4"
                    />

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

              {/* ALL 6 CARDS IN 2-COL GRID ON MOBILE */}
              <div className="lg:hidden grid grid-cols-2 gap-3 order-2">
                {SERVICES.map((svc) => (
                  <ServiceCard
                    key={svc.slug}
                    svc={svc}
                    cardRef={(el) => {
                      mobileCardRefs.current[svc.slug] = el;
                    }}
                  />
                ))}
              </div>

              {/* DESKTOP RIGHT 3 CARDS */}
              <div className="hidden lg:grid lg:grid-cols-1 gap-3">
                {SERVICES.slice(3, 6).map((svc) => (
                  <ServiceCard
                    key={svc.slug}
                    svc={svc}
                    cardRef={(el) => {
                      desktopCardRefs.current[svc.slug] = el;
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

          {/* RIGHT PANEL (Desktop only) */}
          <aside className="hidden lg:flex flex-col gap-2.5">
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
        <div className="relative z-10 mt-3 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2.5 px-2 text-[8.5px] sm:text-[9px] text-slate-300">
          <span className="font-extrabold tracking-widest text-slate-400 uppercase">
            Verified Stack
          </span>
          <div className="flex flex-wrap items-center gap-3">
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
        background: "linear-gradient(135deg, " + svc.hex + "88, rgba(15,23,42,0.55))"
      }}
    >
      <div className="rounded-xl bg-[#060a1a]/95 p-2.5 sm:p-3 h-full flex flex-col justify-between border border-white/5">
        <div>
          <div className="flex items-center justify-between gap-1.5 mb-2">
            <div
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center border shrink-0"
              style={{
                backgroundColor: svc.hex + "1f",
                borderColor: svc.hex + "66",
                color: svc.hex
              }}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <span
              className="text-[7px] sm:text-[7.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full border whitespace-nowrap"
              style={{
                color: svc.hex,
                borderColor: svc.hex + "55",
                backgroundColor: svc.hex + "14"
              }}
            >
              {portText}
            </span>
          </div>

          <div className="text-[11px] sm:text-xs font-bold text-white group-hover:text-sky-200">
            {svc.title}
          </div>
          <div className="text-[8.2px] sm:text-[8.8px] font-semibold text-slate-400 mt-0.5">
            {svc.subtitle}
          </div>
          <p className="text-[9px] sm:text-[9.5px] text-slate-400 leading-relaxed mt-1">
            {svc.shortDesc}
          </p>
        </div>

        <div
          className="mt-2 inline-flex items-center gap-1 text-[9px] sm:text-[9.5px] font-bold"
          style={{ color: svc.hex }}
        >
          Explore Solution <ArrowRight className="w-3 h-3" />
        </div>
      </div>
    </Link>
  );
}
