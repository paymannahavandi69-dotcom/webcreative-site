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

function getVisionModel(): string {
  const raw =
    process.env.GROQ_VISION_MODEL || "meta-llama/llama-4-scout-17b-16e-instruct";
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
  "service", "services", "solution", "solutions", "rag", "retrieval",
  "langchain", "chromadb", "embedding", "vector", "ollama", "groq", "llm",
  "chatbot", "prompt", "parser", "chain", "memory", "crewai", "multi-agent",
  "multi agent", "agent", "agents", "workflow", "guardrail", "research",
  "report", "document", "ocr", "invoice", "vision", "extraction",
  "automation", "voice", "whisper", "tts", "edge-tts", "speech",
  "norwegian", "norsk", "backend", "fastapi", "python", "sqlalchemy",
  "sqlite", "pydantic", "jwt", "api", "rest", "security", "auth",
  "scraping", "scraper", "playwright", "beautifulsoup", "bs4", "requests",
  "browser", "streamlit", "next.js", "nextjs", "tailwind", "netlify",
  "render", "docker", "github", "git", "portfolio", "case study", "lab",
  "demo", "blog", "article", "website", "site", "page", "contact", "form",
  "inquiry", "project", "budget", "price", "pricing", "cost", "quote",
  "timeline", "deadline", "duration", "email", "linkedin", "full name",
  "company", "description", "privacy", "terms", "fill", "submit", "norway",
  "europe", "international", "market", "client", "clients"
];

const SCOPE_CONTEXT = [
  "your", "you", "our", "service", "services", "solution", "project",
  "build", "develop", "implement", "integrate", "need", "looking for",
  "how do", "how to", "what should", "which", "choose", "fill", "submit",
  "hire", "work", "research", "analyze", "analyse", "compare", "cost",
  "price", "timeline", "guide", "help", "use", "company"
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
- No phone number or physical office address is published.
`.trim();

const CLEAN_FORMAT_RULE =
  "Formatting rule: Write clean, readable plain English text. Never use markdown symbols like **, ###, |, backticks, or HTML tags like <br>. Use simple numbered lines or plain hyphens (-) only. ";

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

async function callGroqVision(
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
  imageBase64: string,
  mimeType: string,
  maxTokens = 900
): Promise<string> {
  const dataUrl = imageBase64.startsWith("data:")
    ? imageBase64
    : "data:" + (mimeType || "image/jpeg") + ";base64," + imageBase64;

  const res = await fetch(GROQ_BASE_URL + "/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + apiKey
    },
    body: JSON.stringify({
      model,
      temperature: 0.05,
      max_tokens: maxTokens,
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: [
            { type: "text", text: userPrompt },
            { type: "image_url", image_url: { url: dataUrl } }
          ]
        }
      ]
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error("Groq Vision error " + res.status + ": " + errText.slice(0, 180));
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
        } catch {}
        if (title && snippet) results.push({ title, snippet, url: decodedUrl });
      }
      if (results.length > 0) return results;
    }
  } catch {}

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
      headers: { "User-Agent": "Mozilla/5.0 (compatible; WebCreativeResearch/1.0)" },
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

function extractJsonBlock(raw: string): Record<string, unknown> | null {
  try {
    const cleaned = raw.replace(/```json/gi, "").replace(/```/g, "").trim();
    const first = cleaned.indexOf("{");
    const last = cleaned.lastIndexOf("}");
    if (first === -1 || last === -1 || last <= first) return null;
    return JSON.parse(cleaned.slice(first, last + 1));
  } catch {
    return null;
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
    const imageBase64 = typeof body.imageBase64 === "string" ? body.imageBase64 : "";
    const mimeType = sanitizeInput(String(body.mimeType || "image/jpeg"), 64);

    if (!prompt && !imageBase64) {
      return NextResponse.json({ error: "Prompt or image is required." }, { status: 400 });
    }

    if (detectPromptInjection(prompt) || detectPromptInjection(context)) {
      return NextResponse.json({
        mode: "guardrail",
        output:
          "Request blocked by Prompt Injection Guardrail. Please provide a normal technical or business question."
      });
    }

    const scopeCheckedDemos = ["chat", "site_assistant", "agents", "voice"];
    if (prompt && scopeCheckedDemos.includes(demo) && !isWithinSiteScope(prompt)) {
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

    /* ================= INVOICE DEMO WITH VISION + STRICT JSON ================= */
    if (demo === "invoice") {
      const invoiceSystem =
        "You are a strict Document AI invoice extractor. " +
        "Return ONLY valid JSON with keys: " +
        "invoice_number, vendor, date, currency, tax_rate, line_items (array of {description, quantity, unit_price}), subtotal, tax, total. " +
        "If a field is missing or unreadable, use null (or [] for line_items). Never invent prices, VAT, or vendors. " +
        "Numbers must be plain JSON numbers (no currency symbols inside numbers).";

      try {
        let raw = "";
        if (imageBase64) {
          raw = await callGroqVision(
            apiKey,
            getVisionModel(),
            invoiceSystem,
            prompt || "Extract all invoice fields and line items from this invoice image.",
            imageBase64,
            mimeType
          );
        } else {
          raw = await callGroq(
            apiKey,
            model,
            invoiceSystem,
            "Extract invoice JSON from this raw text:\n" + prompt
          );
        }

        const parsed = extractJsonBlock(raw);
        if (parsed) {
          return NextResponse.json({
            mode: "live",
            model: imageBase64 ? getVisionModel() : model,
            invoice: parsed,
            output: JSON.stringify(parsed, null, 2)
          });
        }

        return NextResponse.json({
          mode: "live",
          model: imageBase64 ? getVisionModel() : model,
          output: raw
        });
      } catch (visionErr) {
        const msg = visionErr instanceof Error ? visionErr.message : "Vision failed";
        if (imageBase64 && prompt.trim()) {
          try {
            const raw = await callGroq(
              apiKey,
              model,
              invoiceSystem,
              "Extract invoice JSON from this text:\n" + prompt
            );
            const parsed = extractJsonBlock(raw);
            return NextResponse.json({
              mode: "live",
              model,
              warning: "Vision model unavailable, used text fallback: " + msg.slice(0, 100),
              invoice: parsed || undefined,
              output: parsed ? JSON.stringify(parsed, null, 2) : raw
            });
          } catch {}
        }
        return NextResponse.json({
          mode: "live",
          warning: msg,
          output:
            "Vision extraction could not complete with the configured Groq vision model (" +
            getVisionModel() +
            "). You can paste the invoice text below for exact JSON extraction."
        });
      }
    }

    /* ================= 4-AGENT RESEARCH WORKFLOW ================= */
    if (demo === "agents") {
      const urlMatches = prompt.match(/https?:\/\/[^\s]+/gi) || [];
      let fetchedPage = "";
      const firstUrl = urlMatches[0];
      if (firstUrl) fetchedPage = await fetchUrlSummary(firstUrl);

      const searchQuery = prompt.replace(/https?:\/\/[^\s]+/gi, "").trim().slice(0, 180);
      const searchResults = await webSearch(searchQuery);

      const sourcesBlock =
        searchResults.length > 0
          ? searchResults
              .map((r, i) => "[" + (i + 1) + "] " + r.title + " (" + r.url + ")\n" + r.snippet)
              .join("\n\n")
          : "No live web search results returned. Do not fabricate sources.";

      const fetchedBlock = fetchedPage ? "\n\nDIRECT URL CONTENT:\n" + fetchedPage : "";

      const researcherOut = await callGroq(
        apiKey,
        model,
        CLEAN_FORMAT_RULE +
          "You are Agent 1: Researcher in a 4-agent CrewAI-style workflow. " +
          "Scope is WebCreative / Payman Nahavandi AI & backend services and related market/technical research. " +
          "Extract ONLY verifiable facts. Never invent URLs, statistics, prices, or benchmark numbers. " +
          "If evidence is missing, explicitly write 'Missing evidence'.",
        "TOPIC / QUESTION:\n" + prompt + "\n\nSITE KNOWLEDGE:\n" + SITE_KNOWLEDGE + "\n\nLIVE WEB SEARCH RESULTS:\n" + sourcesBlock + fetchedBlock,
        650
      );

      const analystOut = await callGroq(
        apiKey,
        model,
        CLEAN_FORMAT_RULE +
          "You are Agent 2: Technical Analyst. Compare and analyze the Researcher findings without adding unverified numbers or invented claims.",
        "ORIGINAL QUESTION:\n" + prompt + "\n\nRESEARCHER NOTES:\n" + researcherOut,
        650
      );

      const writerOut = await callGroq(
        apiKey,
        model,
        CLEAN_FORMAT_RULE +
          "You are Agent 3: Solution Strategist & Writer. Produce a clear structured English report strictly grounded in the Analyst output, connecting to WebCreative services when relevant.",
        "ORIGINAL QUESTION:\n" + prompt + "\n\nANALYST OUTPUT:\n" + analystOut,
        700
      );

      const reviewerOut = await callGroq(
        apiKey,
        model,
        CLEAN_FORMAT_RULE +
          "You are Agent 4: Reviewer & Hallucination Guardrail Auditor. Audit the draft for unsupported claims, fabricated stats/URLs, or missing caveats. Provide: 1) Audit verdict 2) Flagged caveats 3) Final trusted summary.",
        "ORIGINAL QUESTION:\n" + prompt + "\n\nDRAFT REPORT:\n" + writerOut + "\n\nAVAILABLE SOURCES:\n" + sourcesBlock,
        650
      );

      const sourcesList =
        searchResults.length > 0
          ? "\n\nSOURCES USED:\n" +
            searchResults.map((r, i) => i + 1 + ". " + r.title + " — " + r.url).join("\n")
          : "\n\nSOURCES: No live external URLs returned; analysis grounded in site knowledge and prompt only.";

      return NextResponse.json({
        mode: "live",
        model,
        agents: 4,
        output:
          "AGENT 1: RESEARCHER\n" + researcherOut +
          "\n\nAGENT 2: TECHNICAL ANALYST\n" + analystOut +
          "\n\nAGENT 3: SOLUTION STRATEGIST\n" + writerOut +
          "\n\nAGENT 4: REVIEWER & GUARDRAIL\n" + reviewerOut +
          sourcesList
      });
    }

    /* ================= SINGLE-CALL DEMOS ================= */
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
        "Fallback Mode: Live Groq call failed (" +
        message.slice(0, 140) +
        "). Verify GROQ_API_KEY and model availability."
    });
  }
}

function buildSystemPrompt(demo: string, context: string): string {
  const antiHallucinationBase =
    "STRICT RULES: Never invent statistics, fake URLs, fake customer names, or unverified claims. " +
    "If information is absent, explicitly state what is missing instead of guessing. " +
    CLEAN_FORMAT_RULE;

  const scopeLock =
    "SCOPE LOCK: You ONLY answer questions about WebCreative (webcreative.site), Payman Nahavandi, his AI & backend services, Trygg Nett case study, and how to fill/submit the Contact form. " +
    "If the user asks anything unrelated, reply: '" + OUT_OF_SCOPE_REFUSAL + "' ";

  const contactFormGuide =
    "Contact form help: Full Name, Email Address, Company Name (optional), Service Required, Budget (optional), Project Description. ";

  if (demo === "rag") {
    return (
      antiHallucinationBase +
      "You are a grounded RAG assistant. Answer ONLY using the CONTEXT below. If context lacks the answer, reply 'Insufficient context to answer accurately.'\n\nCONTEXT:\n" +
      context
    );
  }

  if (demo === "scrape") {
    return (
      antiHallucinationBase +
      "Outline a realistic Playwright + BeautifulSoup extraction plan and JSON schema preview without fabricating live page content."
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
    "You are the WebCreative AI Assistant representing Payman Nahavandi. Answer clearly about RAG, CrewAI multi-agent workflows, Document AI & OCR, Voice AI, FastAPI backends, portfolio, and Contact form guidance.\n\nSITE KNOWLEDGE:\n" +
    SITE_KNOWLEDGE
  );
}

function getSampleOutput(demo: string, prompt: string): string {
  if (demo === "invoice") {
    return JSON.stringify(
      {
        note: "Sample Mode — add GROQ_API_KEY for live extraction",
        invoice_number: null,
        vendor: null,
        date: null,
        currency: null,
        tax_rate: null,
        line_items: [],
        subtotal: null,
        tax: null,
        total: null
      },
      null,
      2
    );
  }
  if (demo === "agents") {
    return (
      "Sample Mode — configure GROQ_API_KEY for live 4-Agent workflow\n" +
      "Agent 1: Researcher — ready\n" +
      "Agent 2: Analyst — waiting\n" +
      "Agent 3: Strategist — waiting\n" +
      "Agent 4: Reviewer — active"
    );
  }
  return "Sample Mode: GROQ_API_KEY not configured. Prompt: " + prompt.slice(0, 140);
}
