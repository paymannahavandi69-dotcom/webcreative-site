import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blog";
import JsonLd from "@/components/JsonLd";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  const url = "https://webcreative.site/blog/" + post.slug;

  return {
    title: post.title + " | WebCreative Blog",
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url,
      publishedTime: post.date,
      authors: ["Payman Nahavandi"],
      tags: [post.category, "AI Engineering", "RAG", "CrewAI", "FastAPI"]
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt
    }
  };
}

export default async function BlogPostPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const url = "https://webcreative.site/blog/" + post.slug;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    author: {
      "@type": "Person",
      name: "Payman Nahavandi",
      url: "https://webcreative.site"
    },
    publisher: {
      "@type": "Organization",
      name: "WebCreative",
      url: "https://webcreative.site"
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: post.category + ", AI Engineering, RAG, CrewAI, FastAPI, Document AI, WebCreative"
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://webcreative.site" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://webcreative.site/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: url }
    ]
  };

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
          <Link href="/" className="hover:text-sky-300">Home</Link> /{" "}
          <Link href="/blog" className="hover:text-sky-300">Blog</Link> /{" "}
          <span className="text-slate-200">{post.category}</span>
        </nav>

        <div className="flex items-center gap-4 text-xs font-bold">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sky-300 hover:text-white">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs text-sky-300 mb-3">
        <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/30 font-bold">
          {post.category}
        </span>
        <span className="text-slate-400">{post.date}</span>
        <span className="text-slate-500">•</span>
        <span className="text-slate-400">{post.readTime}</span>
      </div>

      <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
        {post.title}
      </h1>
      <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed">
        {post.excerpt}
      </p>

      <div className="mt-8 space-y-5 text-sm text-slate-300 leading-relaxed">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="glass-strong rounded-2xl p-6 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-sm font-bold text-white">
            Need this engineered for your project?
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Payman Nahavandi builds production AI systems for international teams.
          </div>
        </div>
        <Link
          href="/contact"
          className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 inline-flex items-center gap-2"
        >
          Start a Project <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-base font-bold text-white mb-4">Related Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={"/blog/" + r.slug}
                className="glass rounded-xl p-4 hover:border-sky-400/50 transition group"
              >
                <div className="text-[11px] text-sky-300 font-bold mb-1">{r.category}</div>
                <div className="text-sm font-bold text-white group-hover:text-sky-200">
                  {r.title}
                </div>
                <div className="text-xs text-slate-400 mt-1">{r.excerpt}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
