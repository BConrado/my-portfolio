export type Experience = {
  title: string;
  company: string;
  location: string;
  date: string;
  description: string;
  highlights: string[];
  technologies: string[];
};

export const experienceData: Experience[] = [
  {
    title: "Tech Lead & Senior Full Stack Software Engineer",
    company: "Quattrus",
    location: "Porto Alegre, BR (Remote)",
    date: "FEB 2022 – PRESENT",
    description:
      "Collaborated with architects and engineers to implement new features in SaaS ERP products.",
    highlights: [
      "Mentored junior developers",
      "Conducted code reviews focused on SOLID principles",
      "Optimized system performance",
      "Built CI/CD pipelines",
      "Migrated legacy systems",
    ],
    technologies: [
      "React",
      "Node.js",
      "TypeScript",
      ".NET",
      "SQL Server",
    ],
  },
  {
    title: "Game Developer (Self-Employed)",
    company: "Master Cat Games",
    location: "Ivoti, BR",
    date: "MAR 2020 – PRESENT",
    description:
      "Independent game development studio focused on gameplay systems.",
    highlights: [
      "Designed gameplay mechanics",
      "Built scalable engine architecture",
      "Optimized performance",
    ],
    technologies: ["Unity", "C++", "C#"],
  },
];