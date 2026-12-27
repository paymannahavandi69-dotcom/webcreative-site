import { NextResponse } from "next/server";
import {
  checkRateLimit,
  detectPromptInjection,
  getClientIp,
  sanitizeInput
} from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 60;

const GROQ_BASE_URL = "https://api.groq.com/openai/v1";

function getGroqModel(): string {
  const raw = process.env.GROQ_MODEL || "openai/gpt-oss-20b";
  return raw.replace(/^groq\//, "");
}

const OUT_OF_SCOPE_REFUSAL =
  "I'm the WebCreative AI Assistant. I can only answer questions about WebCreative's AI & backend services, Payman Nahavandi's expertise, the Trygg Nett case study, and how to submit a project inquiry through the Contact form. For anything else, please email paymannahavandi69@gmail.com.";

const SCOPE_STRONG = [
  "webcreative",
  "payman",
  "nahavandi",
  "trygg nett",
  "trygg-nett",
  "trygg",
  "your service",
  "your services",
  "your website",
  "your site",
  "your portfolio",
  "contact form",
  "project inquiry",
  "hire you",
  "work with you",
  "freelance",
  "consultation",
  "start a project"
];

const SCOPE_TOPICS = [
  "service",
  "services",
  "solution",
  "solutions",
  "rag",
  "retrieval",
  "langchain",
  "chromadb",
  "embedding",
  "vector",
  "ollama",
  "groq",
  "llm",
  "chatbot",
  "prompt",
  "parser",
  "chain",
  "memory",
  "crewai",
  "multi-agent",
  "multi agent",
  "agent",
  "agents",
  "workflow",
  "guardrail",
  "research",
  "report",
  "document",
  "ocr",
  "invoice",
  "vision",
  "extraction",
  "automation",
  "voice",
  "whisper",
  "tts",
  "edge-tts",
  "speech",
  "norwegian",
  "norsk",
  "backend",
  "fastapi",
  "python",
  "sqlalchemy",
  "sqlite",
  "pydantic",
  "jwt",
  "api",
  "rest",
  "security",
  "auth",
  "scraping",
  "scraper",
  "playwright",
  "beautifulsoup",
  "bs4",
  "requests",
  "browser",
  "streamlit",
  "next.js",
  "nextjs",
  "tailwind",
  "netlify",
  "render",
  "docker",
  "github",
  "git",
  "portfolio",
  "case study",
  "lab",
  "demo",
  "blog",
  "article",
  "website",
  "site",
  "page",
  "contact",
  "form",
  "inquiry",
  "project",
  "budget",
  "price",
  "pricing",
  "cost",
  "quote",
  "timeline",
  "deadline",
  "duration",
  "email",
  "linkedin",
  "full name",
  "company",
  "description",
  "privacy",
  "terms",
  "fill",
  "submit",
  "norway",
  "europe",
  "international",
  "market",
  "client",
  "clients"
];

const SCOPE_CONTEXT = [
  "your",
  "you",
  "our",
  "service",
  "services",
  "solution",
  "project",
  "build",
  "develop",
  "implement",
  "integrate",
  "need",
  "looking for",
  "how do",
  "how to",
  "what should",
  "which",
  "choose",
  "fill",
  "submit",
  "hire",
  "work",
  "research",
  "analyze",
  "analyse",
  "compare",
  "cost",
  "price",
  "timeline",
  "guide",
  "help",
  "use",
  "company"
];

const OFF_TOPIC_PATTERN =
  /weather|recipe|cook|cooking|poem|joke|story|lyrics|translate|homework|math|equation|solve|horoscope|lottery|betting|dating|movie|film|song|football|soccer|basketball|celebrity|politics|election|stock tips|crypto price|travel|hotel|flight|medical|health|diet|fitness|game|minecraft|fortnite|write a python script|sort algorithm|essay|resume for|cover letter/i;

const GREETING_OR_HELP_PATTERN =
  /^(hi|hello|hey|salam|good morning|good evening|thanks|thank you|who are you|what can you do|what do you offer|what services|help|services|contact|start a project)\b/i;

function isWithinSiteScope(raw: string): boolean {
  const text = raw.toLowerCase().trim();
  if (!text) return true;
  if (OFF_TOPIC_PATTERN.test(text)) return false;
  if (SCOPE_STRONG.some((k) => text.includes(k))) return true;
  const hasTopic = SCOPE_TOPICS.some((k) => text.includes(k));
  const hasContext = SCOPE_CONTEXT.some((k) => text.includes(k));
  if (hasTopic && hasContext) return true;
  if (GREETING_OR_HELP_PATTERN.test(text)) return true;
  return false;
}

const SITE_KNOWLEDGE = `
WEBCREATIVE VERIFIED SITE KNOWLEDGE BASE:
- Brand: WebCreative (https://webcreative.site)
- Founder: Payman Nahavandi — AI Backend & Multi-Agent Engineer
- Email: paymannahavandi69@gmail.com
- LinkedIn: https://www.linkedin.com/in/payman-nahavandi-4170a7458
- GitHub: https://github.com/paymannahavandi69-dotcom
- Featured Case Study: Trygg Nett AI Dashboard
  - Portfolio: https://trygg-nett-portfolio.netlify.app
  - Live Demo: https://cwxjhlwchczanydrtegffj.streamlit.app
  - Features: RAG Customer Support Chatbot, CrewAI Multi-Agent Competitor Analysis, Norwegian Language Reports, Invoice & Document OCR, Norwegian Voice Assistant (Whisper STT + Edge-TTS), FastAPI + SQLAlchemy + JWT, Prompt Injection Guardrails, Next.js Website.
- Full Verified AI & Backend Capabilities:
  1. AI Development & RAG: AI Chatbots, RAG Systems, LangChain, ChromaDB, HuggingFace Embeddings, Groq API, OpenAI-compatible APIs, Ollama Local Models, Semantic Search, Document Retrieval, Document Question Answering.
  2. Multi-Agent Systems: CrewAI, Multi-Agent Workflows, Agents and Tools, Agent Memory, Sequential Processes, Guardrails, Error Handling, AI Research and Reporting.
  3. Document Processing & OCR: Invoice Processing, Document Text Extraction, OCR, Vision LLM Integration, Structured Data Extraction, Document Automation.
  4. Voice AI: Whisper Speech-to-Text, Edge-TTS, Text-to-Speech, Voice Assistants, Norwegian Speech Support.
  5. Backend Development: Python, FastAPI, REST APIs, SQLAlchemy, SQLite, Pydantic, JWT Authentication, Secure File Uploads, API Security, Guardrails.
  6. Web Scraping & Automation: Playwright, BeautifulSoup, Requests, Browser Automation, Data Extraction, Workflow Automation.
  7. Frontend & Deployment: Streamlit, Next.js, Tailwind CSS, Netlify, Render, Streamlit Cloud, Docker Fundamentals, Git and GitHub.
- Core Services:
  1. Multi-Agent AI -> /services/multi-agent-ai
  2. RAG Systems -> /services/rag-systems
  3. Document AI & OCR -> /services/document-ai-ocr
  4. Voice AI -> /services/voice-ai
  5. Backend Development -> /services/backend-development
  6. AI Automation & Web Scraping -> /services/ai-automation
- Contact Form Guidance:
  - Full Name: visitor full name
  - Email Address: valid email for reply
  - Company Name (Optional)
  - Service Required: choose one of the 6 services or Full Project Consultation
  - Budget (Optional): e.g. 5,000 - 15,000 NOK / USD
  - Project Description: describe goals, documents/data, language needs (English/Norwegian), timeline, integration requirements
  - After submit: if RESEND_API_KEY configured on server, email is sent to paymannahavandi69@gmail.com; otherwise transparent mailto fallback is shown. No phone support.
- No phone number or physical office address is published.
`.trim();

async function callGroq(
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
  maxTokens = 700
): Promise<string> {
  const res = await fetch(GROQ_BASE_URL + "/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + apiKey
    },
    body: JSON.stringify({
      model,
      temperature: 0.1,
      max_tokens: maxTokens,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ]
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error("Groq error " + res.status + ": " + errText.slice(0, 180));
  }

  const data = await res.json();
  return String(data?.choices?.[0]?.message?.content || "").trim();
}

interface SearchResult {
  title: string;
  snippet: string;
  url: string;
}

async function webSearch(query: string): Promise<SearchResult[]> {
  try {
    const ddgUrl =
      "https://html.duckduckgo.com/html/?q=" + encodeURIComponent(query);
    const res = await fetch(ddgUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36"
      },
      signal: AbortSignal.timeout(8000)
    });

    if (res.ok) {
      const html = await res.text();
      const results: SearchResult[] = [];
      const blockRegex =
        /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<a[^>]*class="result__snippet"[^>]*>([\s\S]*?)<\/a>/gi;
      let match: RegExpExecArray | null;

      while ((match = blockRegex.exec(html)) && results.length < 5) {
        const rawUrl = match[1] || "";
        const title = (match[2] || "").replace(/<[^>]+>/g, "").trim();
        const snippet = (match[3] || "").replace(/<[^>]+>/g, "").trim();
        let decodedUrl = rawUrl;
        try {
          if (rawUrl.includes("uddg=")) {
            const u = new URL(rawUrl, "https://duckduckgo.com");
            decodedUrl = decodeURIComponent(u.searchParams.get("uddg") || rawUrl);
          }
        } catch {
          // keep rawUrl
        }
        if (title && snippet) {
          results.push({ title, snippet, url: decodedUrl });
        }
      }
      if (results.length > 0) return results;
    }
  } catch {
    // fall through to Wikipedia fallback
  }

  try {
    const wikiUrl =
      "https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&srlimit=4&srsearch=" +
      encodeURIComponent(query);
    const res = await fetch(wikiUrl, { signal: AbortSignal.timeout(7000) });
    if (!res.ok) return [];
    const data = await res.json();
    const hits: Array<{ title?: string; snippet?: string }> =
      data?.query?.search || [];
    return hits
      .map((h) => ({
        title: String(h.title || ""),
        snippet: String(h.snippet || "").replace(/<[^>]+>/g, "").trim(),
        url:
          "https://en.wikipedia.org/wiki/" +
          encodeURIComponent(String(h.title || "").replace(/ /g, "_"))
      }))
      .filter((r) => r.title.length > 0);
  } catch {
    return [];
  }
}

async function fetchUrlSummary(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; WebCreativeResearch/1.0)"
      },
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return "URL fetch failed with status " + res.status;
    const html = await res.text();
    const cleaned = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return cleaned.slice(0, 3500);
  } catch {
    return "Could not fetch URL content.";
  }
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit("ai:" + ip, 20, 60_000)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait a moment." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const demo = sanitizeInput(String(body.demo || "chat"), 32);
    const prompt = sanitizeInput(String(body.prompt || ""), 2000);
    const context = sanitizeInput(String(body.context || ""), 3500);

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required." },
        { status: 400 }
      );
    }

    if (detectPromptInjection(prompt) || detectPromptInjection(context)) {
      return NextResponse.json({
        mode: "guardrail",
        output:
          "Request blocked by Prompt Injection Guardrail. Please provide a normal technical or business question."
      });
    }

    /* STRICT DOMAIN SCOPE LOCK for public Q&A + research assistant */
    const scopeCheckedDemos = ["chat", "site_assistant", "agents", "voice"];
    if (scopeCheckedDemos.includes(demo) && !isWithinSiteScope(prompt)) {
      return NextResponse.json({
        mode: "guardrail",
        output: OUT_OF_SCOPE_REFUSAL
      });
    }

    if (demo === "rag" && context.trim().length < 10) {
      return NextResponse.json({
        mode: "guardrail",
        output:
          "Insufficient context: please provide document chunks in the Knowledge Context box so the RAG assistant can answer without guessing."
      });
    }

    const apiKey = process.env.GROQ_API_KEY;
    const model = getGroqModel();

    if (!apiKey || apiKey.includes("اینجا")) {
      return NextResponse.json({
        mode: "sample",
        model,
        output: getSampleOutput(demo, prompt)
      });
    }

    /* =========================================================
       4-AGENT REAL SEQUENTIAL RESEARCH WORKFLOW (SCOPED)
       ========================================================= */
    if (demo === "agents") {
      const urlMatches = prompt.match(/https?:\/\/[^\s]+/gi) || [];
      let fetchedPage = "";
      const firstUrl = urlMatches[0];
      if (firstUrl) {
        fetchedPage = await fetchUrlSummary(firstUrl);
      }

      const searchQuery = prompt
        .replace(/https?:\/\/[^\s]+/gi, "")
        .trim()
        .slice(0, 180);
      const searchResults = await webSearch(searchQuery);

      const sourcesBlock =
        searchResults.length > 0
          ? searchResults
              .map(
                (r, i) =>
                  "[" +
                  (i + 1) +
                  "] " +
                  r.title +
                  " (" +
                  r.url +
                  ")\n" +
                  r.snippet
              )
              .join("\n\n")
          : "No live web search results returned (offline or blocked). Do not fabricate sources.";

      const fetchedBlock = fetchedPage
        ? "\n\nDIRECT URL CONTENT:\n" + fetchedPage
        : "";

      const researcherOut = await callGroq(
        apiKey,
        model,
        "You are Agent 1: Researcher in a 4-agent CrewAI-style workflow. " +
          "The scope is strictly WebCreative / Payman Nahavandi's AI & backend services and market/technical research relevant to them. " +
          "If the topic is unrelated, respond with: '" +
          OUT_OF_SCOPE_REFUSAL +
          "'. " +
          "Extract ONLY verifiable facts from the provided Site Knowledge, Live Web Search Results, and Direct URL Content. " +
          "Never invent URLs, statistics, prices, or benchmark numbers. If evidence is missing, explicitly write 'Missing evidence'.",
        "TOPIC / QUESTION:\n" +
          prompt +
          "\n\nSITE KNOWLEDGE:\n" +
          SITE_KNOWLEDGE +
          "\n\nLIVE WEB SEARCH RESULTS:\n" +
          sourcesBlock +
          fetchedBlock,
        650
      );

      const analystOut = await callGroq(
        apiKey,
        model,
        "You are Agent 2: Technical Analyst. Compare and analyze the Researcher's findings. " +
          "Do not add unverified numbers or invented claims. Clearly separate confirmed facts from assumptions and trade-offs.",
        "ORIGINAL QUESTION:\n" +
          prompt +
          "\n\nRESEARCHER NOTES:\n" +
          researcherOut,
        650
      );

      const writerOut = await callGroq(
        apiKey,
        model,
        "You are Agent 3: Solution Strategist & Writer. Produce a clear, structured English report or action plan " +
          "strictly grounded in the Analyst output. Mention how WebCreative / Payman Nahavandi capabilities (RAG, CrewAI, Document AI, Voice AI, FastAPI) apply when relevant.",
        "ORIGINAL QUESTION:\n" +
          prompt +
          "\n\nANALYST OUTPUT:\n" +
          analystOut,
        700
      );

      const reviewerOut = await callGroq(
        apiKey,
        model,
        "You are Agent 4: Reviewer & Hallucination Guardrail Auditor. " +
          "Audit the draft report for unsupported claims, fabricated stats/URLs, or missing caveats. " +
          "Provide: (1) Audit verdict, (2) Any flagged claims/caveats, (3) Final polished summary the user can trust.",
        "ORIGINAL QUESTION:\n" +
          prompt +
          "\n\nDRAFT REPORT:\n" +
          writerOut +
          "\n\nAVAILABLE SOURCES:\n" +
          sourcesBlock,
        650
      );

      const sourcesList =
        searchResults.length > 0
          ? "\n\nSOURCES USED:\n" +
            searchResults
              .map((r, i) => i + 1 + ". " + r.title + " — " + r.url)
              .join("\n")
          : "\n\nSOURCES: No live external URLs returned; analysis grounded in site knowledge and prompt only.";

      return NextResponse.json({
        mode: "live",
        model,
        agents: 4,
        output:
          "=== [AGENT 1: RESEARCHER] ===\n" +
          researcherOut +
          "\n\n=== [AGENT 2: TECHNICAL ANALYST] ===\n" +
          analystOut +
          "\n\n=== [AGENT 3: SOLUTION STRATEGIST] ===\n" +
          writerOut +
          "\n\n=== [AGENT 4: REVIEWER & GUARDRAIL] ===\n" +
          reviewerOut +
          sourcesList
      });
    }

    /* =========================================================
       SINGLE-CALL DEMOS
       ========================================================= */
    const systemPrompt = buildSystemPrompt(demo, context);
    const output = await callGroq(apiKey, model, systemPrompt, prompt, 650);

    if (!output) {
      return NextResponse.json({
        mode: "sample",
        model,
        output: getSampleOutput(demo, prompt)
      });
    }

    return NextResponse.json({ mode: "live", model, output });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({
      mode: "sample",
      warning: message,
      output:
        "[Fallback Mode] Live Groq call failed (" +
        message.slice(0, 140) +
        "). Verify GROQ_API_KEY and model availability."
    });
  }
}

function buildSystemPrompt(demo: string, context: string): string {
  const antiHallucinationBase =
    "STRICT RULES: Never invent statistics, fake URLs, fake customer names, or unverified claims. " +
    "If information is absent, explicitly state what is missing instead of guessing. ";

  const scopeLock =
    "SCOPE LOCK: You ONLY answer questions about WebCreative (webcreative.site), Payman Nahavandi, his AI & backend services, the Trygg Nett case study, and how to fill or submit the Contact form. " +
    "If the user asks any unrelated question, reply exactly: '" +
    OUT_OF_SCOPE_REFUSAL +
    "'. Never answer off-topic requests such as homework, recipes, weather, general chit-chat, unrelated coding exercises, politics, or entertainment. ";

  const contactFormGuide =
    "Contact form help: Full Name (visitor name), Email Address (valid email for reply), Company Name (optional), Service Required (choose one of the 6 services or Full Project Consultation), Budget (optional e.g. 5,000-15,000 NOK/USD), Project Description (goals, documents/data, English or Norwegian language needs, timeline, integrations). After submit, if email delivery is configured it sends to paymannahavandi69@gmail.com; otherwise a prefilled mailto button is shown. ";

  if (demo === "rag") {
    return (
      antiHallucinationBase +
      "You are a grounded RAG assistant. Answer ONLY using the CONTEXT below. " +
      "If the context does not contain the answer, reply: 'Insufficient context to answer accurately.' " +
      "Do not use outside knowledge.\n\nCONTEXT:\n" +
      context
    );
  }

  if (demo === "invoice") {
    return (
      antiHallucinationBase +
      "Extract invoice data into strict JSON with keys: " +
      "invoice_number, vendor, date, currency, subtotal, tax, total, line_items. " +
      "Use null for any missing field. Never invent numbers. Return valid JSON only."
    );
  }

  if (demo === "scrape") {
    return (
      antiHallucinationBase +
      "Outline a realistic Playwright + BeautifulSoup extraction plan and JSON schema preview. " +
      "Do not fabricate live page content if you cannot access the URL."
    );
  }

  if (demo === "voice") {
    return (
      antiHallucinationBase +
      scopeLock +
      "You are a concise Voice AI assistant for WebCreative. Keep responses short and spoken-friendly."
    );
  }

  return (
    antiHallucinationBase +
    scopeLock +
    contactFormGuide +
    "You are the WebCreative AI Assistant representing Payman Nahavandi. " +
    "Answer clearly about RAG systems, CrewAI multi-agent workflows, Document AI & OCR, Voice AI, FastAPI backends, portfolio, and how to fill the Contact form.\n\nSITE KNOWLEDGE:\n" +
    SITE_KNOWLEDGE
  );
}

function getSampleOutput(demo: string, prompt: string): string {
  if (demo === "agents") {
    return (
      "[Sample Mode — configure GROQ_API_KEY for live 4-Agent workflow]\n" +
      "[Agent 1: Researcher] Ready to fetch web results + site knowledge.\n" +
      "[Agent 2: Technical Analyst] Waiting for research notes.\n" +
      "[Agent 3: Solution Strategist] Waiting for analysis.\n" +
      "[Agent 4: Reviewer] Hallucination guardrail active."
    );
  }
  if (demo === "site_assistant") {
    return (
      "[Sample Mode — configure GROQ_API_KEY for live scoped assistant]\n" +
      "Scoped only to WebCreative services and Contact form guidance. Prompt: " +
      prompt.slice(0, 140)
    );
  }
  return (
    "[Sample Mode] GROQ_API_KEY not configured. Prompt: " + prompt.slice(0, 140)
  );
}
