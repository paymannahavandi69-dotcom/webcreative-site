"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  LogOut,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

interface AdminSession {
  email: string;
  system: {
    groqConfigured: boolean;
    contactConfigured: boolean;
    groqModel: string;
  };
}

export default function AdminPanelPage() {
  const router = useRouter();
  const [session, setSession] = useState<AdminSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSession() {
      try {
        const res = await fetch("/api/admin/me", { cache: "no-store" });
        if (!res.ok) {
          router.replace("/admin");
          return;
        }
        const data = await res.json();
        if (data.ok) {
          setSession({ email: data.email, system: data.system });
        } else {
          router.replace("/admin");
        }
      } catch {
        router.replace("/admin");
      } finally {
        setLoading(false);
      }
    }

    fetchSession();
  }, [router]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin");
  }

  if (loading || !session) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-sm text-slate-300">
        Loading admin panel...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <h1 className="text-3xl font-extrabold text-white flex items-center gap-2.5">
        <ShieldCheck className="w-7 h-7 text-emerald-400" /> WebCreative Admin
        Panel
      </h1>

      <div className="glass-strong rounded-2xl p-6 mt-8 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="text-sm font-bold text-emerald-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Authenticated as{" "}
              {session.email}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              HttpOnly JWT session active (8h expiry) · Edge Middleware verified
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-rose-200 border border-rose-400/40 bg-rose-500/10 hover:bg-rose-500/20"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="glass rounded-xl p-4">
            <div className="text-xs font-bold text-white mb-1">Groq AI API</div>
            <div
              className={
                "text-xs flex items-center gap-1.5 " +
                (session.system.groqConfigured
                  ? "text-emerald-300"
                  : "text-amber-300")
              }
            >
              {session.system.groqConfigured ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Configured (
                  {session.system.groqModel})
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5" /> Sample Mode
                  (GROQ_API_KEY missing)
                </>
              )}
            </div>
          </div>

          <div className="glass rounded-xl p-4">
            <div className="text-xs font-bold text-white mb-1">
              Contact Email Delivery
            </div>
            <div
              className={
                "text-xs flex items-center gap-1.5 " +
                (session.system.contactConfigured
                  ? "text-emerald-300"
                  : "text-amber-300")
              }
            >
              {session.system.contactConfigured ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Resend API configured
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5" /> Mailto fallback active
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
