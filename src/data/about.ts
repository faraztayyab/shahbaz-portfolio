export const about = {
  label: "About",
  title: "I ship products end to end",
  paragraphs: [
    "I'm Shahbaz Tayyab, a full-stack developer. I take complex product work and turn it into software people can use.",
    "I build on both the frontend and the backend, including interfaces, APIs, data, and the workflows that connect them.",
    "I write maintainable code and ship products that hold up in production.",
  ],
  principles: [
    {
      title: "End-to-end product development",
      description:
        "I take a feature through requirements, UI, API, and data into a workflow that ships.",
      icon: "route" as const,
    },
    {
      title: "Scalable and maintainable systems",
      description:
        "I keep architecture clear and patterns reusable so the codebase stays readable as it grows.",
      icon: "structure" as const,
    },
    {
      title: "Third-party integrations",
      description:
        "I wire speech, documents, and external APIs into product flows that stay reliable.",
      icon: "plug" as const,
    },
    {
      title: "Performance and reliability",
      description:
        "I build for real use. Fast interfaces, stable backends, and edge cases handled with care.",
      icon: "gauge" as const,
    },
  ],
} as const;
