import type { StaticImageData } from "next/image";
import cube from "./previews/cube.webp";
import designSynergies from "./previews/design-synergies.webp";
import rhemaChapel from "./previews/rhema-chapel.webp";
import ttMusicAcademy from "./previews/tt-music-academy.webp";

export type ProjectStatus = "current" | "live" | "soon";

export type Project = {
  slug: string;
  name: string;
  role: string;
  period: string;
  status: ProjectStatus;
  summary: string;
  highlights: string[];
  stack: string[];
  url?: string;
  /** A screenshot of the live site's first screen, cropped to 16:10. Imported, so Next also makes its blurred placeholder. */
  preview?: StaticImageData;
};

export const projects: Project[] = [
  {
    slug: "accion",
    name: "Accion Microfinance Bank",
    role: "Full-stack developer (intern)",
    period: "Jun 2026 – Jan 2027",
    status: "current",
    summary: "Internal tools for the bank's staff. No public links: these run inside the bank.",
    highlights: [
      "A digital growth platform where supervisors set targets for Digital Growth Officers and officers track progress against them, used by a team of 10+.",
      "The frontend and API integration for a credit check platform that lets staff query credit bureau APIs to review a customer's credit history.",
      "Mock Java backend services in Spring Boot, with REST endpoints and PostgreSQL / SQL Server databases, to unblock frontend work and testing.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "Java", "Spring Boot", "PostgreSQL", "SQL Server", "MySQL"],
  },
  {
    slug: "rhema-chapel",
    name: "Rhema Chapel Lekki",
    role: "Design Synergies",
    period: "2026",
    status: "live",
    summary: "The church's website: sermons, events, ministries, media and giving.",
    highlights: [
      "All content lives in JSON files, so the church can update text, events and links without touching components.",
      "Events calendar where past events hide themselves, plus a \"This week\" view with a \"Next up\" badge.",
      "Calendar rules like \"last Sunday of the month\" that work out their own dates, always in Lagos time.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Netlify"],
    url: "https://rciclekki.netlify.app",
    preview: rhemaChapel,
  },
  {
    slug: "tt-music-academy",
    name: "T&T Music Academy",
    role: "Full-stack developer (intern), Design Synergies",
    period: "Feb 2025",
    status: "live",
    summary: "A multi-page site for a Lagos music academy: classes, a resource shop and a page for its Zgold children's ministry.",
    highlights: [
      "Shop catalogue rendered from data, with live filtering by category, instrument and difficulty.",
      "Cart with quantities and removal, persisted in localStorage.",
      "Flutterwave checkout, in test mode. The server sets the price, signs the order and confirms the payment, so editing the page can't change what you owe.",
      "No framework and no build step: plain HTML, CSS and JavaScript, responsive down to phones.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Flutterwave", "Netlify"],
    url: "https://tandtmusicacademy.netlify.app",
    preview: ttMusicAcademy,
  },
  {
    slug: "design-synergies",
    name: "Design Synergies",
    role: "Full-stack developer (intern)",
    period: "Jan – Mar 2025",
    status: "live",
    summary: "The company's website, on its own domain, built alongside three other client sites while I worked there.",
    highlights: [
      "Home, about, portfolio and contact pages.",
      "In the same role: a Paystack integration with Java backend services, tested end to end.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "jQuery", "Java", "Paystack"],
    url: "https://designsynergies.tech",
    preview: designSynergies,
  },
  {
    slug: "cube",
    name: "Cube",
    role: "Personal project",
    period: "2026",
    status: "live",
    summary: "A 3D twisty cube in the browser that you can turn with the keyboard, the mouse or your fingers.",
    highlights: [
      "Drag any layer, middle slices included, to turn it, and drag the background to tumble the whole cube freely through 360°.",
      "Standard cube notation on the keyboard, and on phones a switchable on-screen key pad and pinch to zoom.",
      "Solve plays your moves back in reverse, and 133 unit tests cover the cube model and input.",
    ],
    stack: ["TypeScript", "Three.js", "Vite", "Vitest"],
    url: "https://blackdrewl-cube.netlify.app",
    preview: cube,
  },
  {
    slug: "compiler",
    name: "Something from scratch",
    role: "Personal project",
    period: "In progress",
    status: "soon",
    summary: "A compiler, written from the ground up. More soon.",
    highlights: [],
    stack: ["C"],
  },
];
