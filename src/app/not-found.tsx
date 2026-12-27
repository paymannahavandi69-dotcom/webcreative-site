import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-28 text-center">
      <h1 className="text-4xl font-black text-white">404 — Page Not Found</h1>
      <p className="text-sm text-slate-400 mt-3">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-full text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>
    </div>
  );
}
