"use client";

import { useState, useRef, type FormEvent, type ChangeEvent } from "react";
import {
  Send,
  Mic,
  FileText,
  Bot,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  Plus,
  Trash2,
  Download,
  Printer
} from "lucide-react";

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
    desc: "Upload invoice image or paste text, edit extracted prices & export.",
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

interface InvoiceLineItem {
  description: string;
  quantity: number;
  unit_price: number;
}

function cleanDisplayText(raw: string): string {
  return raw
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/```[a-z]*/gi, "")
    .replace(/```/g, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/###\s*/g, "")
    .replace(/##\s*/g, "")
    .replace(/#\s*/g, "")
    .replace(/^\s*\|/gm, "")
    .replace(/\|\s*$/gm, "")
    .replace(/\|/g, " · ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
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

  // Invoice state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [invoiceImageBase64, setInvoiceImageBase64] = useState("");
  const [invoiceImageName, setInvoiceImageName] = useState("");
  const [invoiceMime, setInvoiceMime] = useState("image/jpeg");
  const [invoiceMeta, setInvoiceMeta] = useState({
    invoice_number: "",
    vendor: "",
    date: "",
    currency: "NOK",
    tax_rate: 25
  });
  const [invoiceItems, setInvoiceItems] = useState<InvoiceLineItem[]>([]);

  async function runDemo() {
    setLoading(true);
    setResult("");
    setModeNote("");

    try {
      const payload: Record<string, unknown> = {
        demo: active,
        prompt: input || (active === "chat" ? "What services does WebCreative offer?" : ""),
        context
      };

      if (active === "invoice" && invoiceImageBase64) {
        payload.imageBase64 = invoiceImageBase64;
        payload.mimeType = invoiceMime;
      }

      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (active === "invoice") {
        if (data.invoice && typeof data.invoice === "object") {
          const inv = data.invoice as Record<string, unknown>;
          setInvoiceMeta({
            invoice_number: String(inv.invoice_number || ""),
            vendor: String(inv.vendor || ""),
            date: String(inv.date || ""),
            currency: String(inv.currency || "NOK"),
            tax_rate: typeof inv.tax_rate === "number" ? inv.tax_rate : 25
          });
          const rawItems = Array.isArray(inv.line_items) ? inv.line_items : [];
          setInvoiceItems(
            rawItems.map((it: Record<string, unknown>) => ({
              description: String(it.description || "Item"),
              quantity: Number(it.quantity) || 1,
              unit_price: Number(it.unit_price) || 0
            }))
          );
        }
        setResult(data.output || "");
      } else {
        setResult(data.output || "");
      }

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

  function handleInvoiceFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setModeNote("Please upload an image file (JPG/PNG/WEBP) of the invoice, or paste its text below.");
      return;
    }
    if (file.size > 4.5 * 1024 * 1024) {
      setModeNote("Image is larger than 4.5MB. Please choose a smaller image or paste the text.");
      return;
    }
    setInvoiceMime(file.type || "image/jpeg");
    setInvoiceImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setInvoiceImageBase64(String(reader.result || ""));
      setModeNote("Invoice image ready. Click Run Demo to extract fields.");
    };
    reader.readAsDataURL(file);
  }

  const subtotalCalc = invoiceItems.reduce(
    (sum, it) => sum + (Number(it.quantity) || 0) * (Number(it.unit_price) || 0),
    0
  );
  const taxCalc = (subtotalCalc * (Number(invoiceMeta.tax_rate) || 0)) / 100;
  const totalCalc = subtotalCalc + taxCalc;

  function updateItem(idx: number, patch: Partial<InvoiceLineItem>) {
    setInvoiceItems((prev) =>
      prev.map((it, i) => (i === idx ? { ...it, ...patch } : it))
    );
  }

  function removeItem(idx: number) {
    setInvoiceItems((prev) => prev.filter((_, i) => i !== idx));
  }

  function addItem() {
    setInvoiceItems((prev) => [...prev, { description: "New item", quantity: 1, unit_price: 0 }]);
  }

  function downloadInvoiceJson() {
    const output = {
      invoice_number: invoiceMeta.invoice_number || null,
      vendor: invoiceMeta.vendor || null,
      date: invoiceMeta.date || null,
      currency: invoiceMeta.currency || "NOK",
      tax_rate: Number(invoiceMeta.tax_rate) || 0,
      line_items: invoiceItems,
      subtotal: Number(subtotalCalc.toFixed(2)),
      tax: Number(taxCalc.toFixed(2)),
      total: Number(totalCalc.toFixed(2))
    };
    const blob = new Blob([JSON.stringify(output, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "edited-invoice.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function printInvoice() {
    const win = window.open("", "_blank", "width=760,height=900");
    if (!win) return;
    const rows = invoiceItems
      .map(
        (it) =>
          `<tr><td>${it.description}</td><td style="text-align:right">${it.quantity}</td><td style="text-align:right">${it.unit_price}</td><td style="text-align:right">${(
            it.quantity * it.unit_price
          ).toFixed(2)}</td></tr>`
      )
      .join("");
    win.document.write(`
      <html><head><title>Edited Invoice</title>
      <style>body{font-family:sans-serif;padding:24px;color:#111}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #ccc;padding:8px;font-size:13px}th{background:#f3f4f6;text-align:left}</style>
      </head><body>
      <h2>Invoice Preview (Edited)</h2>
      <p><strong>Invoice #:</strong> ${invoiceMeta.invoice_number || "-"}<br/>
      <strong>Vendor:</strong> ${invoiceMeta.vendor || "-"}<br/>
      <strong>Date:</strong> ${invoiceMeta.date || "-"}<br/>
      <strong>Currency:</strong> ${invoiceMeta.currency || "NOK"}</p>
      <table><thead><tr><th>Description</th><th style="text-align:right">Qty</th><th style="text-align:right">Unit Price</th><th style="text-align:right">Total</th></tr></thead><tbody>${rows}</tbody></table>
      <p style="margin-top:16px"><strong>Subtotal:</strong> ${subtotalCalc.toFixed(2)} ${invoiceMeta.currency}<br/>
      <strong>Tax (${invoiceMeta.tax_rate}%):</strong> ${taxCalc.toFixed(2)} ${invoiceMeta.currency}<br/>
      <strong>Grand Total:</strong> ${totalCalc.toFixed(2)} ${invoiceMeta.currency}</p>
      <script>window.print()</script>
      </body></html>
    `);
    win.document.close();
  }

  function startVoice() {
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      speechSynthesis?: SpeechSynthesis;
    };
    const SpeechRecognition = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setModeNote("Browser Speech Recognition is not available here.");
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = voiceLang;
    rec.onresult = (event: SpeechRecognitionEventLike) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      setInput(transcript);
      if ("speechSynthesis" in window) {
        const utter = new SpeechSynthesisUtterance("Voice input captured: " + transcript);
        utter.lang = voiceLang;
        window.speechSynthesis.speak(utter);
      }
    };
    rec.start();
    setModeNote("Listening in " + voiceLang + "...");
  }

  return (
    <div className="glass-strong rounded-2xl p-4 sm:p-7">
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

        {active === "invoice" && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleInvoiceFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-sky-200 border border-sky-400/50 bg-sky-500/10"
              >
                <Upload className="w-3.5 h-3.5" /> Upload Invoice Image
              </button>
              {invoiceImageName && (
                <span className="text-[11px] text-emerald-300">
                  Selected: {invoiceImageName}
                </span>
              )}
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            {active === "invoice"
              ? "Or Paste Raw Invoice Text / OCR Output"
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

        {/* EDITABLE INVOICE TABLE */}
        {active === "invoice" && (invoiceItems.length > 0 || invoiceMeta.vendor || invoiceMeta.invoice_number) && (
          <div className="rounded-xl bg-[#030612] border border-emerald-500/30 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-emerald-300">
                Editable Document AI Invoice Table
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={downloadInvoiceJson}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-sky-500/15 border border-sky-400/40 text-sky-200"
                >
                  <Download className="w-3 h-3" /> JSON
                </button>
                <button
                  type="button"
                  onClick={printInvoice}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-purple-500/20 border border-purple-400/40 text-purple-100"
                >
                  <Printer className="w-3 h-3" /> Print / PDF
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              <input
                value={invoiceMeta.invoice_number}
                onChange={(e) => setInvoiceMeta({ ...invoiceMeta, invoice_number: e.target.value })}
                placeholder="Invoice #"
                className="rounded-lg bg-[#050918] border border-white/10 px-2.5 py-2 text-white"
              />
              <input
                value={invoiceMeta.vendor}
                onChange={(e) => setInvoiceMeta({ ...invoiceMeta, vendor: e.target.value })}
                placeholder="Vendor"
                className="rounded-lg bg-[#050918] border border-white/10 px-2.5 py-2 text-white"
              />
              <input
                value={invoiceMeta.date}
                onChange={(e) => setInvoiceMeta({ ...invoiceMeta, date: e.target.value })}
                placeholder="Date"
                className="rounded-lg bg-[#050918] border border-white/10 px-2.5 py-2 text-white"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-slate-200">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="text-left py-2">Description</th>
                    <th className="text-right py-2 w-20">Qty</th>
                    <th className="text-right py-2 w-28">Unit Price</th>
                    <th className="text-right py-2 w-24">Total</th>
                    <th className="w-8" />
                  </tr>
                </thead>
                <tbody>
                  {invoiceItems.map((it, idx) => (
                    <tr key={idx} className="border-b border-white/5">
                      <td className="py-1.5 pr-2">
                        <input
                          value={it.description}
                          onChange={(e) => updateItem(idx, { description: e.target.value })}
                          className="w-full rounded bg-transparent border border-white/10 px-2 py-1"
                        />
                      </td>
                      <td className="py-1.5">
                        <input
                          type="number"
                          value={it.quantity}
                          onChange={(e) => updateItem(idx, { quantity: Number(e.target.value) })}
                          className="w-full rounded bg-transparent border border-white/10 px-2 py-1 text-right"
                        />
                      </td>
                      <td className="py-1.5">
                        <input
                          type="number"
                          value={it.unit_price}
                          onChange={(e) => updateItem(idx, { unit_price: Number(e.target.value) })}
                          className="w-full rounded bg-transparent border border-white/10 px-2 py-1 text-right"
                        />
                      </td>
                      <td className="py-1.5 text-right font-semibold text-sky-300">
                        {(it.quantity * it.unit_price).toFixed(2)}
                      </td>
                      <td className="py-1.5 text-right">
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          className="text-rose-400 hover:text-rose-300"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-white/5 border border-white/15 text-slate-200"
              >
                <Plus className="w-3 h-3" /> Add Line Item
              </button>

              <div className="text-xs text-slate-300 space-y-1 text-right">
                <div>Subtotal: <strong>{subtotalCalc.toFixed(2)}</strong></div>
                <div className="flex items-center justify-end gap-2">
                  Tax %
                  <input
                    type="number"
                    value={invoiceMeta.tax_rate}
                    onChange={(e) =>
                      setInvoiceMeta({ ...invoiceMeta, tax_rate: Number(e.target.value) })
                    }
                    className="w-16 rounded bg-[#050918] border border-white/10 px-2 py-0.5 text-right text-white"
                  />
                  : <strong>{taxCalc.toFixed(2)}</strong>
                </div>
                <div className="text-emerald-300 font-bold">
                  Grand Total: {totalCalc.toFixed(2)} {invoiceMeta.currency}
                </div>
              </div>
            </div>
          </div>
        )}

        {result && (
          <div className="rounded-xl bg-[#030612] border border-sky-500/30 p-4">
            <div className="text-[10px] uppercase tracking-widest text-sky-400 font-bold mb-2">
              Demo Output
            </div>
            <pre className="text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
              {cleanDisplayText(result)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
