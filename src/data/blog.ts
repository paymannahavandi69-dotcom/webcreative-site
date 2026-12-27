export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "building-production-rag-systems-with-chromadb-and-groq",
    title:
      "Building Production RAG Systems with ChromaDB, HuggingFace Embeddings, and Groq",
    excerpt:
      "A practical engineering guide to designing grounded Retrieval-Augmented Generation pipelines that stay fast, accurate, and secure.",
    date: "2025-02-10",
    readTime: "6 min read",
    category: "RAG Systems",
    content: [
      "Retrieval-Augmented Generation (RAG) is not just a vector database plugged into an LLM. In production, answer quality depends on document chunking, embedding alignment, retrieval ranking, and strict prompt boundaries.",
      "A reliable architecture separates ingestion from inference. During ingestion, raw PDFs, web pages, and markdown files are cleaned, split into overlapping semantic chunks, embedded with HuggingFace models, and persisted in ChromaDB with metadata filters.",
      "At query time, the user question is embedded, top-K candidate chunks are retrieved, and a PromptTemplate injects only verified context. Using low-latency inference such as Groq API with OpenAI-compatible endpoints keeps response times interactive while Output Parsers enforce structured answers.",
      "Finally, backend security matters: document upload endpoints belong behind JWT authentication, API keys must stay server-side, and guardrails should reject prompt injection attempts before they reach the model."
    ]
  },
  {
    slug: "designing-guardrailed-crewai-multi-agent-workflows",
    title:
      "Designing Guardrailed CrewAI Multi-Agent Workflows for Real Business Automation",
    excerpt:
      "How to coordinate specialized AI agents with tools, shared memory, bounded loops, and validated outputs.",
    date: "2025-02-18",
    readTime: "7 min read",
    category: "Multi-Agent AI",
    content: [
      "Multi-agent systems shine when a task requires multiple perspectives or distinct tool capabilities. With CrewAI, each agent gets a role, goal, backstory, and explicit tool list.",
      "Uncontrolled autonomy is risky. Production crews should use sequential or bounded hierarchical processes, explicit max iterations, and Pydantic output validation at each handoff.",
      "Memory allows downstream agents to build on upstream research without repeating expensive tool calls. Guardrails verify citations, block policy violations, and catch malformed JSON before returning responses through FastAPI.",
      "When combined with RAG, a researcher agent can query internal documentation while an analyst agent computes structured comparisons and a report agent formats the final English or Norwegian deliverable."
    ]
  },
  {
    slug: "document-ai-invoice-ocr-with-vision-llms-and-pydantic",
    title:
      "Document AI: Combining OCR and Vision LLMs for Reliable Invoice Extraction",
    excerpt:
      "Why schema validation with Pydantic turns messy OCR text into dependable financial data.",
    date: "2025-03-02",
    readTime: "5 min read",
    category: "Document AI",
    content: [
      "Traditional OCR extracts characters but struggles with multi-column invoice layouts, VAT tables, and varying languages. Vision-capable LLMs add layout understanding on top of OCR text.",
      "The winning pattern is hybrid: OCR extracts raw text and bounding boxes, a structured extraction prompt asks the vision/LLM layer to populate a strict schema, and Pydantic validates dates, currency amounts, and vendor fields.",
      "Invalid records are flagged for human review instead of silently corrupting downstream databases. Stored via SQLAlchemy, every processed invoice carries traceability metadata for auditing."
    ]
  }
];
