export const site = {
  name: "Ali Haider",
  title: "AI Engineer | Full-Stack AI Developer",
  location: "Pakistan",
  education: "BS Computer Science, FAST NUCES",
  description: "Ali Haider is an AI Engineer in Pakistan building LLM-powered applications, RAG systems, agent workflows and production-minded full-stack products.",
  github: "https://github.com/Alihaider6532184",
  linkedin: "https://www.linkedin.com/in/alihaider65",
  email: "top043126@gmail.com",
  resumeUrl: "/resume.pdf",
};

export type ProjectCategory = "AI Engineering" | "Full-Stack" | "Automation" | "Computer Vision";
export type Project = {
  id: string; number: string; name: string; eyebrow: string; description: string;
  categories: ProjectCategory[]; stack: string[]; highlights: string[];
  github?: string; live?: string; visual: "avatar" | "crm" | "patho" | "mail" | "lung" | "dent" | "pathfinder";
  award?: string;
};

export const projects: Project[] = [
  {
    id: "avatar", number: "01", name: "Avatar Chatbot", eyebrow: "PITB · CONVERSATIONAL AI",
    description: "A browser-based conversational assistant with a lifelike avatar, document-aware answers and real-time interactions.",
    categories: ["AI Engineering", "Full-Stack"], stack: ["Next.js", "TypeScript", "RAG", "WebSockets"],
    highlights: ["Document retrieval and semantic search", "Streaming conversational responses", "Browser-based avatar interaction", "Repository confirms a Next.js and TypeScript implementation"],
    github: "https://github.com/Alihaider6532184/avatar-chatbot", live: "https://avatar-chatbot-psi.vercel.app/", visual: "avatar",
  },
  {
    id: "leadguard", number: "02", name: "LeadGuard CRM", eyebrow: "LEAD OPERATIONS · FULL-STACK",
    description: "An intelligent lead generation and CRM platform designed to carry a prospect from first touch through an active sales pipeline.",
    categories: ["Full-Stack", "Automation"], stack: ["CRM", "Lead routing", "Workflow automation"],
    highlights: ["Landing pages and opt-in lead capture", "Pipeline management and CRM dashboard", "Workload-aware lead assignment and reassignment", "Lead acknowledgement workflows"],
    github: "https://github.com/Alihaider6532184/leadguard", live: "https://leadguard-ecdbbf.azurewebsites.net/login", visual: "crm",
  },
  {
    id: "patho", number: "03", name: "Patho-Assist AI", eyebrow: "MEDICAL AI · RESEARCH TOOLING",
    description: "An offline, cross-modal AI assistant for histopathology research, built around local-first workflows.",
    categories: ["AI Engineering", "Computer Vision"], stack: ["Python", "FastAPI", "RAG", "Vision AI"],
    highlights: ["Cross-modal histopathology research assistant", "Offline-first design", "Backend includes Python and FastAPI", "Repository describes a 16 GB RAM optimized setup"],
    github: "https://github.com/Alihaider6532184/Patho-Assist-AI", live: "https://patho-assist-ai.vercel.app/", visual: "patho",
  },
  {
    id: "mailflow", number: "04", name: "MailFlow", eyebrow: "AI PRODUCTIVITY · WINNER, FAST VIBEVIBE",
    description: "An AI-powered email workspace that helps people summarize, reply to and compose messages with less friction.",
    categories: ["AI Engineering", "Full-Stack"], stack: ["React", "Gemini API", "MongoDB", "Vercel"],
    highlights: ["AI email summarization", "Intelligent reply generation", "AI-assisted email composition", "Winner of FAST VibeVibe among 40 teams"],
    live: "https://mailflow-client-kappa.vercel.app/login", visual: "mail", award: "FAST VibeVibe · 1st place",
  },
  {
    id: "lung", number: "05", name: "Lung Cancer Classification", eyebrow: "COMPUTER VISION · EXPERIMENTAL",
    description: "A deep learning image-classification project exploring CNN and ResNet approaches for lung cancer imagery.",
    categories: ["Computer Vision", "AI Engineering"], stack: ["CNN", "ResNet", "Grad-CAM", "GPU experiments"],
    highlights: ["CNN test accuracy: 95.47%", "ResNet training accuracy: 97.16%", "ResNet validation accuracy: 99.34% in the recorded experiment", "Grad-CAM explainability exploration; experimental results, not clinical validation"],
    visual: "lung",
  },
  {
    id: "dentassist", number: "06", name: "DentAssist", eyebrow: "AI PROJECT",
    description: "An AI-powered dental assistance project. Project details can be added as the implementation is documented.",
    categories: ["AI Engineering"], stack: [], highlights: [], visual: "dent",
  },
  {
    id: "pathfinder", number: "07", name: "AI-Pathfinder", eyebrow: "INTELLIGENT SEARCH",
    description: "An AI-focused project demonstrating intelligent problem-solving and search concepts.",
    categories: ["AI Engineering"], stack: [], highlights: [], github: "https://github.com/Alihaider6532184/AI-Pathfinder", visual: "pathfinder",
  },
];

export const skillGroups = [
  { title: "AI & machine learning", note: "Models, language systems, and retrieval", skills: ["Python", "Machine Learning", "Deep Learning", "LLM APIs", "RAG", "Embeddings", "Vector Search", "AI Agents", "LangChain", "LangGraph", "Computer Vision", "Whisper"] },
  { title: "Backend & development", note: "Applications, APIs, and data layers", skills: ["FastAPI", "Node.js", "TypeScript", "REST APIs", "WebSockets", "React", "Next.js", "MongoDB", "PostgreSQL", "pgvector"] },
  { title: "Automation & infrastructure", note: "Connected workflows and delivery", skills: ["n8n", "API Integrations", "Workflow Automation", "Docker", "Git", "GitHub", "AWS", "Cloud Deployment"] },
];
