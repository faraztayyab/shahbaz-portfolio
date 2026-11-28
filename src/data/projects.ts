import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "elliott",
    name: "Elliott",
    tagline: "Legal and estate-planning platform",
    description:
      "A legal and estate-planning platform for client onboarding, questionnaires, asset summaries, family diagrams, document drafting, and administration.",
    featured: true,
    technologies: ["Next.js", "Node.js", "MongoDB", "Python", "docxtpl"],
    contributions: [
      "Built the frontend and backend independently",
      "Built client onboarding and management workflows",
      "Built dynamic questionnaires and conditional forms",
      "Built asset summaries and family diagrams",
      "Built estate-planning workflows",
      "Built document drafting and review",
      "Built administration, team management, and role-based access",
      "Built document generation with Python and docxtpl",
    ],
    contributionScope: "independent",
    responsibilities: [
      "Full ownership of frontend and backend",
      "Complex workflow and form systems",
      "Document generation pipeline",
      "Role-based admin and team management",
    ],
    overview:
      "Elliott supports legal teams through client onboarding, structured questionnaires, asset and family documentation, drafting workflows, and admin controls.",
    problem:
      "Estate-planning work involves conditional steps, sensitive client data, and heavy document work that is hard to manage across disconnected tools.",
    technicalImplementation: [
      "Full-stack architecture across frontend and backend",
      "Dynamic questionnaire engine with conditional logic",
      "Document drafting and review flows",
      "Python document generation with docxtpl",
      "Role-based access for administration and team management",
    ],
    keyFeatures: [
      "Client onboarding and management",
      "Dynamic questionnaires and conditional forms",
      "Asset summaries and family diagrams",
      "Estate-planning workflows",
      "Document drafting and review",
      "Admin, team management, and RBAC",
      "Automated document generation",
    ],
    challenges: [
      {
        challenge:
          "Modeling highly conditional estate-planning questionnaires without brittle form logic.",
        solution:
          "Built a dynamic questionnaire system that evaluates conditions as users move through workflows.",
      },
      {
        challenge:
          "Generating consistent legal documents from structured client data.",
        solution:
          "Built a Python and docxtpl document generation service tied to the drafting flows.",
      },
    ],
    accent: "blue",
  },
  {
    slug: "benaa",
    name: "Benaa",
    tagline: "Healthcare SaaS with AI clinical documentation",
    description:
      "Healthcare SaaS with AI clinical documentation, subscription-driven modules, and clinical workflows.",
    technologies: ["React", "Node.js", "Deepgram", "MongoDB"],
    contributions: [
      "Shipped new product features",
      "Built subscription plan-driven module activation",
      "Integrated Deepgram speech-to-text",
      "Built Benaa Scribe clinical documentation workflows",
      "Supported SOAP, DAP, and BIRP note formats",
      "Worked on patient, clinic, medication, and meeting workflows",
      "Contributed backend work and third-party integrations",
    ],
    contributionScope: "team",
    responsibilities: [
      "Feature development on an existing healthcare SaaS product",
      "Speech-to-text integration for clinical documentation",
      "Subscription-driven module activation",
      "Clinical note format support and workflow work",
    ],
    overview:
      "Benaa is a healthcare SaaS product for clinical operations and AI documentation. My work covered product features, integrations, and documentation workflows. I did not design the original product architecture.",
    problem:
      "Clinical teams need faster documentation and plan-based module access without breaking existing healthcare operations.",
    technicalImplementation: [
      "Feature work across patient, clinic, medication, and meeting workflows",
      "Deepgram speech-to-text integration for Benaa Scribe",
      "Subscription plan-driven module activation",
      "Clinical note support for SOAP, DAP, and BIRP formats",
      "Backend and third-party integration work",
    ],
    keyFeatures: [
      "AI clinical documentation via Benaa Scribe",
      "Speech-to-text clinical note capture",
      "SOAP, DAP, and BIRP note formats",
      "Subscription-based module activation",
      "Patient, clinic, medication, and meeting workflows",
    ],
    challenges: [
      {
        challenge:
          "Adding speech-to-text to clinical documentation without breaking clinician workflows.",
        solution:
          "Connected Deepgram into Benaa Scribe so clinicians can capture and structure notes in supported formats.",
      },
      {
        challenge:
          "Turning subscription plans into feature access across the product.",
        solution:
          "Built subscription plan-driven module activation tied to available product capabilities.",
      },
    ],
    accent: "violet",
  },
  {
    slug: "fmf",
    name: "FMF",
    shortName: "Fast Mortgage Freedom",
    tagline: "Website redevelopment with custom backend",
    description:
      "Frontend redesign and a custom backend for the Fast Mortgage Freedom website.",
    technologies: ["Next.js", "Express", "MongoDB"],
    contributions: [
      "Redesigned and built the frontend",
      "Built a custom backend",
      "Improved the existing website experience",
    ],
    contributionScope: "independent",
    responsibilities: [
      "Frontend redesign and implementation",
      "Custom backend development",
      "Experience improvements for the existing product",
    ],
    overview:
      "Fast Mortgage Freedom needed a clearer web experience and a custom backend for its content and user flows.",
    problem:
      "The existing site needed a cleaner frontend and a backend that fit the product.",
    technicalImplementation: [
      "Frontend redesign and implementation",
      "Custom backend development",
      "Clearer information architecture and interaction flow",
    ],
    keyFeatures: [
      "Redesigned frontend",
      "Custom backend",
      "Improved website usability",
    ],
    challenges: [
      {
        challenge:
          "Improving the website while introducing a custom backend that fits the product.",
        solution:
          "Rebuilt the frontend and built a custom backend for a cleaner, more maintainable experience.",
      },
    ],
    accent: "cyan",
  },
  {
    slug: "riayah-plus",
    name: "Riayah Plus",
    tagline: "Healthcare platform with web and mobile apps",
    description:
      "Healthcare platform spanning web and mobile, including a React Native mobile app I built independently.",
    technologies: ["React Native", "Node.js", "MongoDB"],
    contributions: [
      "Frontend and backend contributions on the web platform",
      "Built the React Native mobile app independently",
    ],
    contributionScope: "mobile",
    responsibilities: [
      "Web frontend and backend contributions",
      "Independent ownership of the React Native mobile app",
    ],
    overview:
      "Riayah Plus is a healthcare platform with web and mobile apps. I contributed to the platform and owned the React Native mobile app end to end.",
    problem:
      "Healthcare users needed consistent access on web and mobile as the product grew.",
    technicalImplementation: [
      "Frontend and backend contributions to the web platform",
      "Independent React Native mobile app development",
      "Mobile workflows aligned with healthcare platform needs",
    ],
    keyFeatures: [
      "Web platform contributions",
      "React Native mobile app",
      "Healthcare-oriented user workflows",
    ],
    challenges: [
      {
        challenge:
          "Shipping a mobile experience independently while staying aligned with the broader platform.",
        solution:
          "Built the React Native app end to end and contributed to shared frontend and backend needs.",
      },
    ],
    accent: "purple",
  },
  {
    slug: "rentcomp",
    name: "Rentcomp",
    tagline: "Property comparison platform",
    description:
      "A platform that compares user-submitted property details against comparable listings and shows rental market context.",
    technologies: ["Next.js", "Playwright", "MongoDB"],
    contributions: [
      "Frontend and backend development",
      "Property comparison workflows",
      "Listing scraping integration",
    ],
    contributionScope: "independent",
    responsibilities: [
      "Full-stack development for property comparison workflows",
      "Listing scraping integration",
      "Comparison presentation for rental market context",
    ],
    overview:
      "Rentcomp helps users compare a submitted property against comparable listings so they can see rental market positioning.",
    problem:
      "Users needed a clearer way to compare a property against relevant market listings instead of checking scattered sources by hand.",
    technicalImplementation: [
      "Frontend and backend property comparison flows",
      "Listing scraping integration",
      "Comparable listing presentation for rental market analysis",
    ],
    keyFeatures: [
      "User-submitted property comparison",
      "Comparable listing analysis",
      "Listing scraping integration",
      "Rental market comparison presentation",
    ],
    challenges: [
      {
        challenge:
          "Gathering comparable listings and presenting them in a useful comparison workflow.",
        solution:
          "Built comparison workflows backed by listing scraping and structured property comparison views.",
      },
    ],
    accent: "blue",
  },
  {
    slug: "easybounce-cheapverifier",
    name: "EasyBounce & CheapVerifier",
    tagline: "Frontend and third-party integration services",
    description:
      "Frontend development and third-party integration work for EasyBounce and CheapVerifier.",
    technologies: ["React", "APIs", "Third-party integrations"],
    contributions: [
      "Frontend development",
      "Third-party integration services",
    ],
    contributionScope: "frontend",
    responsibilities: [
      "Frontend implementation",
      "Third-party service integrations",
    ],
    overview:
      "EasyBounce and CheapVerifier needed frontend work and third-party integrations for product-facing workflows.",
    problem:
      "The products needed reliable frontend experiences connected to external services.",
    technicalImplementation: [
      "Frontend development for product interfaces",
      "Third-party API and service integrations",
    ],
    keyFeatures: [
      "Frontend product interfaces",
      "Third-party integrations",
    ],
    challenges: [
      {
        challenge:
          "Connecting frontend experiences cleanly to external third-party services.",
        solution:
          "Built frontend flows and integration handling for each product's service requirements.",
      },
    ],
    accent: "violet",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProject() {
  return projects.find((project) => project.featured) ?? projects[0];
}

export function getGridProjects() {
  return projects.filter((project) => !project.featured);
}
