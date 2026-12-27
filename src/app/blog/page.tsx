import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Engineering Blog | RAG, CrewAI, FastAPI & Document AI | WebCreative",
  description:
    "Technical articles by Payman Nahavandi covering production RAG pipelines, CrewAI multi-agent workflows, Document AI OCR, and FastAPI architecture.",
  alternates: { canonical: "https://webcreative.site/blog" }
};

export default function BlogPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
        Technical AI &amp; Backend Blog
      </h1>
      <p className="text-sm text-slate-300 mt-3">
        Practical engineering guides on RAG systems, CrewAI multi-agent workflows, Document AI,
        and FastAPI.
      </p>

      <div className="space-y-6 mt-10">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="glass-strong rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-sky-300 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/30 font-bold">
                {post.category}
              </span>
              <span className="text-slate-400">{post.date}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">{post.readTime}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white">
              <Link
                href={"/blog/" + post.slug}
                className="hover:text-sky-200 transition"
              >
                {post.title}
              </Link>
            </h2>
            <p className="text-sm text-slate-300 mt-2">{post.excerpt}</p>

            <Link
              href={"/blog/" + post.slug}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-white"
            >
              Read Full Article <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
