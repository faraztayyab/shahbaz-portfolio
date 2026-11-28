export const site = {
  name: "Shahbaz Tayyab",
  title: "Full-Stack Developer",
  monogram: "ST.",
  location: "Lahore, Pakistan",
  email: "shahbaztayyab1386@gmail.com",
  github: "https://github.com/faraztayyab",
  linkedin: "https://www.linkedin.com/in/shahbaz-tayyab/",
  cvPath: "/Shahbaz-Tayyab-CV.pdf",
  tagline:
    "I build web apps, SaaS products, and production systems that ship.",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  availability: "Available for new opportunities",
  headlineBefore: "I build digital products that solve ",
  headlineAccent: "real problems",
  headlineAfter: ".",
  description:
    "I'm Shahbaz Tayyab, a full-stack developer. I turn product requirements into working web apps and digital products.",
  primaryCta: { label: "Explore My Work", href: "#work" },
  secondaryCta: { label: "Let's Talk", href: "#contact" },
  capabilities: [
    { label: "Full-Stack Development", icon: "layers" as const },
    { label: "Product Engineering", icon: "code" as const },
    { label: "API & Third-Party Integrations", icon: "link" as const },
    { label: "Scalable & Maintainable Systems", icon: "chart" as const },
  ],
} as const;
