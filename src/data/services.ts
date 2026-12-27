export type ServiceColorKey = "purple" | "blue" | "green" | "cyan" | "royal" | "violet";

export interface ServiceCardItem {
  slug: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  colorKey: ServiceColorKey;
  hex: string;
  portLabel: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  problems: string[];
  solutions: { title: string; desc: string }[];
  capabilities: string[];
  technologies: string[];
  useCases: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceCardItem[] = [
  {
    slug: "multi-agent-ai",
    title: "Multi-Agent AI",
    subtitle: "CrewAI Autonomous Teams",
    shortDesc: "Collaborative AI agent crews with tools, memory, and guardrails.",
    colorKey: "purple",
    hex: "#a855f7",
    portLabel: "Agent Mesh",
    metaTitle: "Multi-Agent AI Development & CrewAI Systems | WebCreative",
    metaDescription:
      "Custom CrewAI multi-agent AI development with action tools, shared memory, sequential workflows, guardrails, and secure FastAPI integration.",
    intro:
      "Build autonomous AI teams that divide complex work, invoke real tools, share memory, and validate outputs through strict guardrails. I engineer production-ready multi-agent systems with CrewAI and FastAPI.",
    problems: [
      "Manual research and reporting workflows consume hours of repetitive effort.",
      "Single-prompt LLMs hallucinate or lose structure on multi-step business tasks.",
      "Internal APIs and data tools are not connected to an orchestrated reasoning layer."
    ],
    solutions: [
      {
        title: "Role-Based Agent Crews",
        desc: "Specialized researcher, analyst, writer, and reviewer agents configured for reliable handoffs."
      },
      {
        title: "Custom Action Tools",
        desc: "Python tools, web scrapers, retrieval endpoints, and internal API connectors."
      },
      {
        title: "Shared Memory & Guardrails",
        desc: "Context retention between tasks with strict output validation and error recovery."
      }
    ],
    capabilities: [
      "CrewAI multi-agent workflow architecture",
      "Sequential and hierarchical task orchestration",
      "Custom agent tools and action execution",
      "Agent memory and context sharing",
      "Prompt injection and output guardrails",
      "FastAPI endpoints exposing agent crews",
      "Streamlit and Next.js interfaces for triggering crews"
    ],
    technologies: [
      "CrewAI",
      "Python",
      "FastAPI",
      "Groq API",
      "OpenAI-compatible APIs",
      "Pydantic",
      "Guardrails"
    ],
    useCases: [
      "Automated competitor research and structured reports",
      "Multi-step document and invoice analysis pipelines",
      "Lead qualification and workflow orchestration",
      "Automated technical due diligence with tool execution"
    ],
    faqs: [
      {
        q: "Can multi-agent crews use my own internal tools?",
        a: "Yes. I build custom Python tool wrappers so agents can call your databases, scrapers, and REST APIs safely."
      },
      {
        q: "How do you prevent runaway agent loops or bad outputs?",
        a: "Each workflow uses bounded iterations, strict Pydantic output schemas, and guardrails before final responses are returned."
      },
      {
        q: "Can the crew be called from an existing web app?",
        a: "Yes. Crews are exposed through clean FastAPI endpoints secured with JWT and API validation."
      }
    ]
  },
  {
    slug: "rag-systems",
    title: "RAG Systems",
    subtitle: "Retrieval-Augmented Generation",
    shortDesc: "Private knowledge chatbots grounded in your documents with vector search.",
    colorKey: "blue",
    hex: "#38bdf8",
    portLabel: "Vector Retrieval",
    metaTitle: "RAG Chatbot Development & Vector Search Systems | WebCreative",
    metaDescription:
      "Custom RAG system development with LangChain, ChromaDB, HuggingFace embeddings, semantic search, and grounded document question answering.",
    intro:
      "Turn private documents, manuals, and databases into accurate, citation-backed AI assistants. I build complete Retrieval-Augmented Generation pipelines that ground every answer in your real data.",
    problems: [
      "Teams waste time searching scattered PDFs, policies, and technical documentation.",
      "Generic chatbots invent answers and cannot cite internal company knowledge.",
      "Sensitive company documents cannot be uploaded to public chat tools."
    ],
    solutions: [
      {
        title: "Document Chunking & Embeddings",
        desc: "Clean text extraction and HuggingFace embeddings stored in ChromaDB."
      },
      {
        title: "Semantic Retriever Pipeline",
        desc: "Top-K semantic search combined with prompt templates and output parsers."
      },
      {
        title: "Grounded Chat Interfaces",
        desc: "Streamlit or Next.js chat experiences connected to secure FastAPI backends."
      }
    ],
    capabilities: [
      "End-to-end RAG architecture",
      "ChromaDB vector database setup",
      "HuggingFace and OpenAI-compatible embeddings",
      "Document question answering with source grounding",
      "Semantic search and metadata filtering",
      "Local Ollama and cloud Groq LLM integration",
      "Conversational memory and history persistence"
    ],
    technologies: [
      "LangChain",
      "ChromaDB",
      "HuggingFace Embeddings",
      "Groq API",
      "Ollama",
      "FastAPI",
      "Streamlit"
    ],
    useCases: [
      "Internal knowledge base assistants",
      "Customer support grounded in product documentation",
      "Technical manual and policy Q&A systems",
      "Research repositories with semantic retrieval"
    ],
    faqs: [
      {
        q: "Can the RAG system run with local Ollama models?",
        a: "Yes. The pipeline supports both Groq cloud inference and local Ollama models for private on-premise workflows."
      },
      {
        q: "How do you reduce hallucinations?",
        a: "Retrieved chunks are injected into strict prompt templates, and the model is instructed to answer only from provided context with citations."
      },
      {
        q: "Which vector databases do you work with?",
        a: "ChromaDB is my primary lightweight vector store, and I can also integrate other vector databases as needed."
      }
    ]
  },
  {
    slug: "document-ai-ocr",
    title: "Document AI",
    subtitle: "OCR & Structured Extraction",
    shortDesc: "Invoice processing, OCR pipelines, and vision LLM data extraction.",
    colorKey: "green",
    hex: "#10b981",
    portLabel: "Document Parser",
    metaTitle: "Document AI & OCR Automation Development | WebCreative",
    metaDescription:
      "Custom Document AI and OCR pipelines for invoice processing, text extraction, vision LLM integration, and structured JSON data extraction.",
    intro:
      "Automate document-heavy operations with OCR, vision LLM extraction, and schema validation. Transform unstructured invoices, receipts, and PDFs into clean structured data.",
    problems: [
      "Manual invoice and PDF data entry is slow and prone to human error.",
      "Scanned documents have inconsistent layouts that break basic parsers.",
      "Extracted data arrives messy and is not validated against database schemas."
    ],
    solutions: [
      {
        title: "OCR & Text Extraction",
        desc: "Hybrid OCR and vision LLM pipelines handling scanned and digital PDFs."
      },
      {
        title: "Structured Data Extraction",
        desc: "Pydantic schema validation outputting clean JSON ready for SQLAlchemy."
      },
      {
        title: "Invoice & Document Automation",
        desc: "Automated ingestion endpoints with file upload and status tracking."
      }
    ],
    capabilities: [
      "Invoice processing and field extraction",
      "Document text extraction and cleaning",
      "OCR integration for scanned files",
      "Vision LLM document understanding",
      "Structured JSON output with Pydantic",
      "Secure file upload APIs",
      "Human-readable validation summaries"
    ],
    technologies: [
      "OCR",
      "Vision LLMs",
      "Python",
      "FastAPI",
      "Pydantic",
      "SQLAlchemy",
      "PDF Processing"
    ],
    useCases: [
      "Accounts payable invoice automation",
      "Purchase order and receipt parsing",
      "Contract metadata extraction",
      "Automated document classification pipelines"
    ],
    faqs: [
      {
        q: "Can you process Norwegian and English documents?",
        a: "Yes. OCR and vision LLM pipelines can extract fields from both Norwegian and English invoices and documents."
      },
      {
        q: "What format does the extracted output use?",
        a: "Output is validated through Pydantic models and returned as structured JSON, ready to store in SQL databases."
      },
      {
        q: "Can users upload files from a web dashboard?",
        a: "Yes. Secure file upload endpoints with validation can be connected to Streamlit or Next.js interfaces."
      }
    ]
  },
  {
    slug: "voice-ai",
    title: "Voice AI",
    subtitle: "Speech-to-Text & TTS Assistants",
    shortDesc: "Whisper STT, Edge-TTS, and Norwegian voice assistant pipelines.",
    colorKey: "cyan",
    hex: "#06b6d4",
    portLabel: "Audio Stream",
    metaTitle: "Voice AI Development: Whisper STT & Edge-TTS | WebCreative",
    metaDescription:
      "Custom Voice AI assistant development with Whisper speech-to-text, Edge-TTS text-to-speech, and Norwegian language speech support.",
    intro:
      "Build interactive voice assistants that listen, reason, and respond naturally. I combine Whisper speech-to-text, LLM reasoning, and Edge-TTS synthesis with Norwegian language support.",
    problems: [
      "Users need hands-free interaction instead of typing into forms.",
      "Standard voice tools struggle with Norwegian accents and domain terminology.",
      "Audio pipelines are disconnected from backend AI workflows and databases."
    ],
    solutions: [
      {
        title: "Whisper Speech-to-Text",
        desc: "Accurate transcription of user voice input including Norwegian speech."
      },
      {
        title: "Edge-TTS Speech Synthesis",
        desc: "Natural text-to-speech responses with selectable voices and low latency."
      },
      {
        title: "Integrated Voice Assistants",
        desc: "Connected to RAG knowledge bases and FastAPI backends for real actions."
      }
    ],
    capabilities: [
      "Whisper speech-to-text integration",
      "Edge-TTS text-to-speech streaming",
      "Voice assistant pipelines",
      "Norwegian language speech support",
      "Browser microphone recording UI",
      "FastAPI audio endpoints",
      "Guardrailed AI responses"
    ],
    technologies: ["Whisper", "Edge-TTS", "Python", "FastAPI", "Groq API", "Web Audio API"],
    useCases: [
      "Norwegian customer service voice assistants",
      "Hands-free internal knowledge lookup",
      "Voice-driven document and status queries",
      "Accessible web applications with spoken responses"
    ],
    faqs: [
      {
        q: "Does the voice assistant support Norwegian?",
        a: "Yes. Whisper handles Norwegian speech recognition and Edge-TTS generates Norwegian spoken responses."
      },
      {
        q: "Can it work with my private RAG knowledge base?",
        a: "Yes. Voice input can be transcribed, routed through RAG retrieval, and spoken back via TTS."
      },
      {
        q: "What backend powers the voice assistant?",
        a: "FastAPI handles audio upload, transcription, LLM reasoning, and TTS generation cleanly."
      }
    ]
  },
  {
    slug: "backend-development",
    title: "Backend Development",
    subtitle: "FastAPI & Secure APIs",
    shortDesc: "High-performance Python REST APIs with JWT and SQLAlchemy.",
    colorKey: "royal",
    hex: "#3b82f6",
    portLabel: "API Gateway",
    metaTitle: "FastAPI Backend Development & Secure REST APIs | WebCreative",
    metaDescription:
      "Custom Python FastAPI backend development with JWT authentication, SQLAlchemy, SQLite, Pydantic validation, and secure file uploads.",
    intro:
      "Robust, secure, and fast Python backends built for AI products. I design FastAPI REST APIs with JWT authentication, SQLAlchemy persistence, Pydantic validation, and clean architecture.",
    problems: [
      "Prototype AI scripts lack secure APIs and user authentication.",
      "Frontends need reliable JSON endpoints with validation and error handling.",
      "Unstructured codebases become hard to maintain and deploy."
    ],
    solutions: [
      {
        title: "FastAPI REST Endpoints",
        desc: "Async endpoints with Pydantic schemas, OpenAPI documentation, and clean error responses."
      },
      {
        title: "JWT Authentication & Security",
        desc: "Secure login, password hashing, protected routes, and rate-limit friendly design."
      },
      {
        title: "SQLAlchemy Persistence",
        desc: "Relational models managing users, uploads, chat history, and job states."
      }
    ],
    capabilities: [
      "REST API architecture with FastAPI",
      "JWT authentication and route security",
      "SQLAlchemy + SQLite database modeling",
      "Pydantic request and response validation",
      "Secure file upload handling",
      "API security and input sanitization",
      "Deployment on Render and Streamlit Cloud"
    ],
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Pydantic",
      "JWT",
      "Docker fundamentals",
      "Render"
    ],
    useCases: [
      "Backend APIs for AI SaaS products",
      "Secure document upload and processing services",
      "Multi-agent workflow orchestration endpoints",
      "Internal automation microservices"
    ],
    faqs: [
      {
        q: "Do you provide API documentation?",
        a: "Yes. FastAPI automatically generates OpenAPI/Swagger documentation and I keep endpoint contracts clean and typed."
      },
      {
        q: "How is authentication handled?",
        a: "JWT bearer tokens with password hashing, protected dependencies, and clear separation between public and private routes."
      },
      {
        q: "Can it run without Docker?",
        a: "Yes. Projects can run directly with Python virtual environments and deploy to Render or Netlify-backed APIs."
      }
    ]
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    subtitle: "Scraping & Workflow Pipelines",
    shortDesc: "Playwright scraping, data extraction, and end-to-end AI workflows.",
    colorKey: "violet",
    hex: "#8b5cf6",
    portLabel: "Automation Bus",
    metaTitle: "AI Automation & Web Scraping Development | WebCreative",
    metaDescription:
      "Custom AI automation and web scraping services using Playwright, BeautifulSoup, Requests, and RAG ingestion pipelines.",
    intro:
      "Connect the web, your documents, and AI models into automated workflows. I build Playwright scrapers, data cleaning pipelines, and AI-driven automation systems that feed your knowledge base.",
    problems: [
      "Valuable market and competitor data sits trapped in websites and repositories.",
      "Manual copy-paste workflows slow down reporting and research.",
      "Scraped data is noisy and never reaches AI systems in usable form."
    ],
    solutions: [
      {
        title: "Playwright Browser Automation",
        desc: "Dynamic JS scraping, pagination, authentication flows, and structured extraction."
      },
      {
        title: "Requests & BeautifulSoup Parsing",
        desc: "Fast HTML cleaning and data normalization for static pages."
      },
      {
        title: "RAG & Agent Ingestion",
        desc: "Chunk scraped content into vector databases or feed directly into CrewAI agents."
      }
    ],
    capabilities: [
      "Playwright headless browser scraping",
      "BeautifulSoup and Requests parsing",
      "GitHub and documentation scraping projects",
      "Data extraction and cleanup",
      "Workflow automation scripts",
      "Direct RAG ingestion pipelines",
      "Scheduled and triggered jobs"
    ],
    technologies: [
      "Playwright",
      "BeautifulSoup",
      "Requests",
      "Python",
      "LangChain",
      "ChromaDB",
      "FastAPI"
    ],
    useCases: [
      "Competitor website monitoring and analysis",
      "GitHub repository documentation ingestion into RAG",
      "Automated market research data collection",
      "Lead and catalog data extraction pipelines"
    ],
    faqs: [
      {
        q: "Can you scrape dynamic websites built with JavaScript?",
        a: "Yes. Playwright headless browser automation handles dynamic content, scrolling, and interaction."
      },
      {
        q: "Can scraped data feed a chatbot?",
        a: "Yes. Scraped content can be cleaned, chunked, embedded, and stored in ChromaDB for RAG question answering."
      },
      {
        q: "Is web scraping always permitted?",
        a: "I implement respectful scraping targeting public pages and compliant sources according to project requirements."
      }
    ]
  }
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
