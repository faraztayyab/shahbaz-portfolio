export type ExperienceEntry = {
  company: string;
  role: string;
  duration: string;
  description: string;
  highlights: string[];
  technologies: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "BugMonks",
    role: "Full-Stack Developer",
    duration: "December 2024 to November 2026",
    description:
      "I worked on production apps in healthcare, legal, and business domains, covering frontend, backend, integrations, and full product features.",
    highlights: [
      "Built Elliott independently across frontend and backend.",
      "Added healthcare SaaS features and AI clinical documentation work in Benaa.",
      "Built frontend and backend features for multiple business apps.",
      "Built and integrated third-party services.",
      "Built the React Native mobile app for Riayah Plus.",
      "Worked with workflows, dashboards, APIs, and database-backed apps.",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "React Native",
      "Python",
      "Deepgram",
    ],
  },
];
