"use client";

import Link from "next/link";
import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Lock, ArrowLeft, AlertTriangle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("auth") === "required") setAuthRequired(true);

    async function checkSession() {
      try {
        const res = await fetch("/api/admin/me", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.ok) {
            router.replace("/admin/panel");
            return;
          }
        }
      } catch {
        // ignore
      } finally {
        setChecking(false);
      }
    }

    checkSession();
  }, [router]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed.");
      } else {
        router.replace("/admin/panel");
      }
    } catch {
      setError("Network error during login.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
        <Lock className="w-6 h-6 text-sky-400" /> Admin Sign In
      </h1>
      <p className="text-xs text-slate-400 mt-2">
        Private JWT-protected control panel for Payman Nahavandi.
      </p>

      {authRequired && (
        <div className="mt-4 flex items-center gap-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-xl px-3.5 py-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0" /> Please sign in to
          access the admin panel.
        </div>
      )}

      {checking ? (
        <div className="glass rounded-2xl p-6 mt-6 text-sm text-slate-300">
          Checking session...
        </div>
      ) : (
        <form
          onSubmit={handleLogin}
          className="glass-strong rounded-2xl p-6 sm:p-8 mt-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Admin Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl bg-[#040816] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
              placeholder="paymannahavandi69@gmail.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl bg-[#040816] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3.5 py-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 shadow-glowPurple disabled:opacity-60"
          >
            <Lock className="w-4 h-4" />
            {loading ? "Signing in..." : "Sign In to Admin"}
          </button>
        </form>
      )}
    </div>
  );
}
