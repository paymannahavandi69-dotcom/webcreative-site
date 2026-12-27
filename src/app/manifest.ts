import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WebCreative — AI Backend & Multi-Agent Engineer",
    short_name: "WebCreative",
    description:
      "Custom RAG systems, CrewAI multi-agent workflows, Document AI & OCR, Voice AI, and secure FastAPI backends.",
    start_url: "/",
    display: "standalone",
    background_color: "#02040a",
    theme_color: "#38bdf8",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml"
      }
    ]
  };
}
