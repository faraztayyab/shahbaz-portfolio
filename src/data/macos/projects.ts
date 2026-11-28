export type MacOSProject = {
  id: string;
  name: string;
  client: string;
  year: number;
  file: string;
  platforms: string[];
  device: "browser" | "phone" | "watch" | "mac";
  c1: string;
  c2: string;
  big?: string;
  small?: string;
  tagline: string;
  summary: string;
  role: string;
  team: string;
  time: string;
  challenge: string;
  approach: string[];
  metrics: [string, string][];
};

export const macosProjects: MacOSProject[] = [
  {
    id: "elliott",
    name: "Elliott",
    client: "Legal & estate planning",
    year: 2025,
    file: "Elliott — platform",
    platforms: ["Web", "Backend"],
    device: "browser",
    c1: "#5b9bff",
    c2: "#1a2a73",
    big: "Onboard",
    small: "Client → documents",
    tagline: "Legal and estate-planning platform",
    summary:
      "A platform for client onboarding, questionnaires, asset summaries, family diagrams, document drafting, and administration.",
    role: "Full-stack (independent)",
    team: "Solo on frontend and backend",
    time: "Production build",
    challenge:
      "Estate-planning work involves conditional steps, sensitive client data, and heavy document work that is hard to manage across disconnected tools.",
    approach: [
      "Built the frontend and backend independently.",
      "Built client onboarding and management workflows.",
      "Built dynamic questionnaires and conditional forms.",
      "Built asset summaries, family diagrams, and estate-planning workflows.",
      "Built document drafting, review, and Python/docxtpl generation.",
      "Built administration, team management, and role-based access.",
    ],
    metrics: [
      ["Next.js", "Frontend"],
      ["Node.js", "Backend"],
      ["Python", "Documents"],
      ["Independent", "Ownership"],
    ],
  },
  {
    id: "benaa",
    name: "Benaa",
    client: "Healthcare SaaS",
    year: 2025,
    file: "Benaa — Scribe",
    platforms: ["Web", "AI", "Backend"],
    device: "browser",
    c1: "#b07cff",
    c2: "#4a1a73",
    big: "Scribe",
    small: "SOAP · DAP · BIRP",
    tagline: "Healthcare SaaS with AI clinical documentation",
    summary:
      "Healthcare SaaS with AI clinical documentation, subscription-driven modules, and clinical workflows.",
    role: "Full-stack (team)",
    team: "Feature work on existing product",
    time: "Ongoing product work",
    challenge:
      "Clinical teams need faster documentation and plan-based module access without breaking existing healthcare operations.",
    approach: [
      "Shipped new product features across patient, clinic, medication, and meeting workflows.",
      "Integrated Deepgram speech-to-text for Benaa Scribe.",
      "Built subscription plan-driven module activation.",
      "Supported SOAP, DAP, and BIRP note formats.",
      "Contributed backend work and third-party integrations.",
    ],
    metrics: [
      ["Deepgram", "Speech-to-text"],
      ["React", "Frontend"],
      ["Node.js", "Backend"],
      ["Team", "Contribution"],
    ],
  },
  {
    id: "fmf",
    name: "FMF",
    client: "Fast Mortgage Freedom",
    year: 2024,
    file: "FMF — rebuild",
    platforms: ["Web", "Backend"],
    device: "browser",
    c1: "#3ee6a8",
    c2: "#0b6b62",
    big: "Rebuild",
    small: "Frontend + API",
    tagline: "Website redevelopment with custom backend",
    summary:
      "Frontend redesign and a custom backend for the Fast Mortgage Freedom website.",
    role: "Full-stack (independent)",
    team: "Solo rebuild",
    time: "Site redevelopment",
    challenge:
      "The existing site needed a cleaner frontend and a backend that fit the product.",
    approach: [
      "Redesigned and built the frontend.",
      "Built a custom backend.",
      "Improved information architecture and interaction flow.",
    ],
    metrics: [
      ["Next.js", "Frontend"],
      ["Express", "Backend"],
      ["MongoDB", "Data"],
      ["Independent", "Ownership"],
    ],
  },
  {
    id: "riayah",
    name: "Riayah Plus",
    client: "Healthcare platform",
    year: 2024,
    file: "Riayah — mobile",
    platforms: ["Mobile", "Web", "Backend"],
    device: "phone",
    c1: "#ff6fb5",
    c2: "#7a1a5a",
    big: "Mobile",
    small: "React Native",
    tagline: "Healthcare platform with web and mobile apps",
    summary:
      "Healthcare platform spanning web and mobile, including a React Native mobile app built independently.",
    role: "Mobile + platform",
    team: "Web contributions; mobile owned end to end",
    time: "Platform + app",
    challenge:
      "Healthcare users needed consistent access on web and mobile as the product grew.",
    approach: [
      "Contributed frontend and backend work on the web platform.",
      "Built the React Native mobile app independently.",
      "Aligned mobile workflows with healthcare platform needs.",
    ],
    metrics: [
      ["React Native", "Mobile"],
      ["Node.js", "Backend"],
      ["MongoDB", "Data"],
      ["Independent", "Mobile app"],
    ],
  },
  {
    id: "rentcomp",
    name: "Rentcomp",
    client: "Property comparison",
    year: 2024,
    file: "Rentcomp — compare",
    platforms: ["Web", "Backend"],
    device: "browser",
    c1: "#ffa36c",
    c2: "#b9461a",
    big: "Compare",
    small: "Market context",
    tagline: "Property comparison platform",
    summary:
      "A platform that compares user-submitted property details against comparable listings and shows rental market context.",
    role: "Full-stack (independent)",
    team: "Solo full-stack",
    time: "Product build",
    challenge:
      "Users needed a clearer way to compare a property against relevant market listings instead of checking scattered sources by hand.",
    approach: [
      "Built frontend and backend property comparison flows.",
      "Integrated listing scraping.",
      "Presented comparable listings for rental market analysis.",
    ],
    metrics: [
      ["Next.js", "Frontend"],
      ["Playwright", "Scraping"],
      ["MongoDB", "Data"],
      ["Independent", "Ownership"],
    ],
  },
  {
    id: "easybounce",
    name: "EasyBounce",
    client: "EasyBounce & CheapVerifier",
    year: 2024,
    file: "Integrations — frontend",
    platforms: ["Web"],
    device: "browser",
    c1: "#5ac8fa",
    c2: "#0a4a8a",
    big: "APIs",
    small: "Third-party glue",
    tagline: "Frontend and third-party integration services",
    summary:
      "Frontend development and third-party integration work for EasyBounce and CheapVerifier.",
    role: "Frontend + integrations",
    team: "Product-facing services",
    time: "Feature work",
    challenge:
      "The products needed reliable frontend experiences connected to external services.",
    approach: [
      "Built frontend product interfaces.",
      "Wired third-party API and service integrations.",
      "Kept product-facing flows reliable under external service constraints.",
    ],
    metrics: [
      ["React", "Frontend"],
      ["APIs", "Integrations"],
      ["Services", "Third-party"],
      ["Frontend", "Focus"],
    ],
  },
];
