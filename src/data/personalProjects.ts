import deskHome from "../assets/support-desk/home.webp";
import deskInbox from "../assets/support-desk/inbox.webp";
import deskTicket from "../assets/support-desk/ticket.webp";
import deskDashboard from "../assets/support-desk/dashboard.webp";
import deskKb from "../assets/support-desk/knowledge-base.webp";
import deskSubmit from "../assets/support-desk/submit.webp";
import deskLogin from "../assets/support-desk/login.webp";
import shopHome from "../assets/zara/home.webp";
import shopMenu from "../assets/zara/menu.webp";
import shopSearch from "../assets/zara/search.webp";
import shopFilters from "../assets/zara/filters.webp";
import shopBag from "../assets/zara/bag.webp";

export type PersonalProject = {
  title: string;
  description: string;
  techs: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  year: string;
  role: string;
  highlights: string[];
  stack: { group: string; items: string[] }[];
  shots: { src: string; caption: string }[];
  note?: string;
};

export const personalProjects: PersonalProject[] = [
  {
    title: "Support Desk",
    description:
      "A support desk where AI helps but a human decides. It triages each ticket and drafts a reply from the knowledge base with citations, and nothing is sent until an agent approves it.",
    techs: ["Next.js", "FastAPI", "Postgres + pgvector", "LLM"],
    image: deskHome,
    githubUrl: "https://github.com/khant21699/ai-support-deck",
    year: "2026",
    role: "Fullstack",
    highlights: [
      "AI triage sets category, priority and sentiment, with validation, one retry and safe defaults.",
      "Replies are drafted only from the knowledge base. A draft with no valid citation is discarded.",
      "Hybrid search merges meaning-based and keyword rankings.",
      "Agent and admin roles enforced by the API, with an httpOnly cookie session.",
      "Dashboard for ticket volume, response times and AI draft acceptance rate.",
    ],
    stack: [
      {
        group: "Frontend",
        items: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Recharts"],
      },
      {
        group: "Backend",
        items: ["Python", "FastAPI", "SQLModel", "Alembic", "Pydantic", "JWT"],
      },
      { group: "Database", items: ["PostgreSQL", "pgvector"] },
      { group: "AI", items: ["Ollama", "OpenAI-compatible APIs", "Claude"] },    ],
    shots: [
      { src: deskHome, caption: "Landing page" },
      { src: deskInbox, caption: "Agent inbox with filters and search" },
      { src: deskTicket, caption: "Ticket thread with AI labels" },
      { src: deskDashboard, caption: "Dashboard" },
      { src: deskKb, caption: "Knowledge base" },
      { src: deskSubmit, caption: "Public ticket form" },
      { src: deskLogin, caption: "Agent login" },
    ],
  },
  {
    title: "Zara-Inspired Storefront",
    description:
      "A recreation of a minimalist fashion e-commerce site, built as two apps: a Next.js storefront and an Express API with its own product catalogue, search and accounts.",
    techs: ["Next.js", "Express", "PostgreSQL", "Better Auth"],
    image: shopHome,
    liveUrl: "https://zara-inspired-ecommerce.vercel.app",
    githubUrl: "https://github.com/khant21699/zara-inspired-ecommerce",
    year: "2026",
    role: "Fullstack",
    highlights: [
      "Product listings with sorting, colour and size filters, and pagination.",
      "Full-text search with a substring fallback for partial words.",
      "Sign-in through the Next.js server, so the session token never reaches client JavaScript.",
      "REST API documented with OpenAPI 3.1.",
      "Seeded catalogue of 266 products and 2,517 colour and size variants.",
    ],
    stack: [
      {
        group: "Frontend",
        items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"],
      },
      {
        group: "Backend",
        items: ["Node.js", "Express 5", "Zod", "Better Auth", "OpenAPI"],
      },
      { group: "Database", items: ["PostgreSQL"] },    ],
    shots: [
      { src: shopHome, caption: "Home" },
      { src: shopMenu, caption: "Navigation menu" },
      { src: shopSearch, caption: "Search results" },
      { src: shopFilters, caption: "Sort and filter panel" },
      { src: shopBag, caption: "Shopping bag" },
    ],
    note: "Non-commercial portfolio recreation. Not affiliated with Zara or any brand.",
  },
];
