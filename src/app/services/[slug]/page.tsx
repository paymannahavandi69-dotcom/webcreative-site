import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/data/services";
import JsonLd from "@/components/JsonLd";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) return {};

  const url = "https://webcreative.site/services/" + svc.slug;

  return {
    title: svc.metaTitle,
    description: svc.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: svc.metaTitle,
      description: svc.metaDescription,
      url
    },
    twitter: {
      card: "summary_large_image",
      title: svc.metaTitle,
      description: svc.metaDescription
    }
  };
}

export default async function ServiceDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) notFound();

  const pageUrl = "https://webcreative.site/services/" + svc.slug;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    description: svc.metaDescription,
    provider: {
      "@type": "Person",
      name: "Payman Nahavandi",
      url: "https://webcreative.site"
    },
    url: pageUrl
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: svc.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://webcreative.site"
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://webcreative.site/services"
      },
      {
        "@type": "ListItem",
        position: 3,
        name: svc.title,
        item: pageUrl
      }
    ]
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
          <Link href="/" className="hover:text-sky-300">Home</Link> /{" "}
          <Link href="/services" className="hover:text-sky-300">Services</Link> /{" "}
          <span className="text-slate-200">{svc.title}</span>
        </nav>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-white"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>
      </div>

      <div
        className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3"
        style={{
          color: svc.hex,
          border: "1px solid " + svc.hex + "66",
          backgroundColor: svc.hex + "14"
        }}
      >
        {svc.subtitle}
      </div>

      <h1 className="text-3xl sm:text-5xl font-black text-white">
        {svc.title} Development Services
      </h1>
      <p className="text-base text-slate-300 leading-relaxed mt-5 max-w-4xl">{svc.intro}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">Problems This Solves</h2>
          <ul className="space-y-3 text-xs text-slate-300">
            {svc.problems.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <span className="text-rose-400 font-bold">•</span> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">Core Capabilities</h2>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {svc.capabilities.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-bold text-white mb-5">Engineering Solutions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {svc.solutions.map((sol) => (
            <div key={sol.title} className="glass-strong rounded-2xl p-5">
              <h3 className="text-sm font-bold text-white">{sol.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-2">{sol.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        <div className="glass rounded-2xl p-6">
          <h2 className="text-base font-bold text-white mb-3">Real-World Use Cases</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            {svc.useCases.map((u) => (
              <li key={u}>▸ {u}</li>
            ))}
          </ul>
        </div>
        <div className="glass rounded-2xl p-6">
          <h2 className="text-base font-bold text-white mb-3">Related Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {svc.technologies.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-lg text-xs bg-purple-500/15 border border-purple-400/35 text-purple-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-bold text-white mb-5">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {svc.faqs.map((f) => (
            <div key={f.q} className="glass rounded-xl p-5">
              <h3 className="text-sm font-bold text-sky-200">{f.q}</h3>
              <p className="text-xs text-slate-300 leading-relaxed mt-2">{f.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-strong rounded-2xl p-8 mt-12 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div>
          <h2 className="text-lg font-bold text-white">Need {svc.title} for your project?</h2>
          <p className="text-xs text-slate-300 mt-1">
            Request a technical discussion or send your requirements directly.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="px-6 py-3 rounded-full text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-purple-600 inline-flex items-center gap-2"
          >
            Start a Project <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/services"
            className="px-6 py-3 rounded-full text-xs font-bold text-sky-200 border border-sky-400/40"
          >
            All Services
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-full text-xs font-bold text-slate-200 border border-white/15"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
