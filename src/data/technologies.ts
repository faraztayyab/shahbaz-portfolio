export type TechCategory = "frontend" | "backend" | "database" | "tools";

export type Technology = {
  name: string;
  category: TechCategory;
  mark: string;
  accent: string;
};

export const techCategories: { id: TechCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "tools", label: "Tools & Libraries" },
];

export const technologies: Technology[] = [
  // Frontend
  { name: "React.js", category: "frontend", mark: "Re", accent: "#22D3EE" },
  { name: "Next.js", category: "frontend", mark: "Nx", accent: "#F8FAFC" },
  { name: "TypeScript", category: "frontend", mark: "TS", accent: "#3B82F6" },
  { name: "JavaScript", category: "frontend", mark: "JS", accent: "#F59E0B" },
  { name: "Tailwind CSS", category: "frontend", mark: "Tw", accent: "#22D3EE" },
  { name: "Bootstrap", category: "frontend", mark: "Bs", accent: "#8B5CF6" },

  // Backend
  { name: "Node.js", category: "backend", mark: "No", accent: "#22C55E" },
  { name: "Express.js", category: "backend", mark: "Ex", accent: "#A1AABF" },
  { name: "Python", category: "backend", mark: "Py", accent: "#3B82F6" },
  { name: "REST APIs", category: "backend", mark: "API", accent: "#A855F7" },

  // Database
  { name: "MongoDB", category: "database", mark: "Mg", accent: "#22C55E" },
  { name: "Mongoose", category: "database", mark: "Mo", accent: "#A855F7" },
  { name: "MySQL", category: "database", mark: "My", accent: "#3B82F6" },
  { name: "SQL", category: "database", mark: "SQL", accent: "#22D3EE" },

  // Tools and Libraries
  { name: "Redux Toolkit", category: "tools", mark: "Rx", accent: "#A855F7" },
  { name: "React Hook Form", category: "tools", mark: "HF", accent: "#EC4899" },
  { name: "Yup", category: "tools", mark: "Yp", accent: "#22C55E" },
  { name: "GSAP", category: "tools", mark: "GS", accent: "#88CE02" },
  { name: "Framer Motion", category: "tools", mark: "FM", accent: "#A855F7" },
  { name: "Recharts", category: "tools", mark: "Rc", accent: "#22D3EE" },
  { name: "React Native", category: "tools", mark: "RN", accent: "#22D3EE" },
  { name: "Git", category: "tools", mark: "Git", accent: "#F97316" },
  { name: "GitHub", category: "tools", mark: "GH", accent: "#F8FAFC" },
];
