"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Sparkles } from "lucide-react";

const serviceLinks = [
  { href: "/services/multi-agent-ai", label: "Multi-Agent AI" },
  { href: "/services/rag-systems", label: "RAG Systems" },
  { href: "/services/document-ai-ocr", label: "Document AI & OCR" },
  { href: "/services/voice-ai", label: "Voice AI" },
  { href: "/services/backend-development", label: "Backend Development" },
  { href: "/services/ai-automation", label: "AI Automation & Scraping" }
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header
      className={
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 " +
        (scrolled
          ? "bg-[#030614]/92 backdrop-blur-xl border-b border-purple-500/25 shadow-[0_4px_30px_rgba(0,0,0,0.55)]"
          : "bg-[#030614]/55 backdrop-blur-md border-b border-transparent")
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="WebCreative Home">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-sky-400 via-purple-500 to-fuchsia-500 p-[1.5px] shadow-glowCyan">
            <div className="w-full h-full rounded-full bg-[#040816] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-sky-300" />
            </div>
          </div>
          <div className="leading-tight">
            <span className="text-white font-extrabold tracking-wider text-sm sm:text-base block">
              WebCreative
            </span>
            <span className="hidden sm:block text-[9px] text-slate-400 tracking-widest uppercase">
              AI Backend &amp; Multi-Agent
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
          <Link href="/" className={pathname === "/" ? "text-white" : "hover:text-white transition"}>
            Home
          </Link>
          <Link href="/about" className={pathname === "/about" ? "text-white" : "hover:text-white transition"}>
            About
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={
                "flex items-center gap-1 transition " +
                (pathname.startsWith("/services") ? "text-white" : "hover:text-white")
              }
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
            >
              Services <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {servicesOpen && (
              <div className="absolute top-full right-0 pt-3 w-72">
                <div className="glass-strong rounded-xl p-2.5 flex flex-col gap-1">
                  <Link
                    href="/services"
                    className="px-3 py-2 rounded-lg text-xs font-bold text-sky-300 hover:bg-purple-500/20"
                  >
                    All Services Overview
                  </Link>
                  {serviceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="px-3 py-2 rounded-lg text-xs text-slate-200 hover:bg-purple-500/20 hover:text-white transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/projects"
            className={pathname.startsWith("/projects") ? "text-white" : "hover:text-white transition"}
          >
            Projects
          </Link>
          <Link href="/ai-lab" className={pathname === "/ai-lab" ? "text-white" : "hover:text-white transition"}>
            AI Lab
          </Link>
          <Link href="/blog" className={pathname === "/blog" ? "text-white" : "hover:text-white transition"}>
            Blog
          </Link>
          <Link href="/contact" className={pathname === "/contact" ? "text-white" : "hover:text-white transition"}>
            Contact
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 shadow-glowPurple transition"
          >
            Start a Project
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="lg:hidden text-slate-200 p-2 rounded-lg hover:bg-white/5"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#030614]/98 border-t border-purple-500/20 px-4 py-4 flex flex-col gap-1.5 text-sm max-h-[80vh] overflow-y-auto">
          <Link href="/" className="py-2 text-slate-200">Home</Link>
          <Link href="/about" className="py-2 text-slate-200">About</Link>
          <Link href="/services" className="py-2 text-sky-300 font-semibold">Services (All)</Link>
          {serviceLinks.map((s) => (
            <Link key={s.href} href={s.href} className="pl-4 py-1.5 text-xs text-slate-400">
              • {s.label}
            </Link>
          ))}
          <Link href="/projects" className="py-2 text-slate-200">Projects</Link>
          <Link href="/ai-lab" className="py-2 text-slate-200">AI Lab</Link>
          <Link href="/blog" className="py-2 text-slate-200">Blog</Link>
          <Link href="/contact" className="py-2 text-slate-200">Contact</Link>
          <Link
            href="/contact"
            className="mt-2 text-center py-2.5 rounded-full font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600"
          >
            Start a Project
          </Link>
        </div>
      )}
    </header>
  );
}
