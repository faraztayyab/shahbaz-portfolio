export type ProjectContribution =
  | "independent"
  | "team"
  | "frontend"
  | "mobile";

export type Project = {
  slug: string;
  name: string;
  shortName?: string;
  tagline: string;
  description: string;
  featured?: boolean;
  technologies: string[];
  contributions: string[];
  contributionScope: ProjectContribution;
  responsibilities: string[];
  overview: string;
  problem: string;
  technicalImplementation: string[];
  keyFeatures: string[];
  challenges: { challenge: string; solution: string }[];
  /** Path under /public — leave empty for designed placeholder */
  screenshot?: string;
  accent?: "blue" | "violet" | "cyan" | "purple";
};
