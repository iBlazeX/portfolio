import type { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    slug: "ros2-diagnostics",
    title: "ROS2 Diagnostic Monitoring System",
    year: 2026,
    category: "Systems",
    summary: "Collect, publish, and visualize diagnostics across robotic systems.",
    description:
      "A ROS2-based diagnostic monitoring system for collecting, publishing, and visualizing diagnostics across robotic systems.",
    stack: ["ROS2", "C++", "Linux"],
    accent: "red",
    status: "active",
    links: [
    { label: "GitHub", href: "https://github.com/iBlazeX/ros2-diagnostic-monitoring-framework" },
    { label: "Demo",   href: "https://…" },
  ],
  },
  {
    slug: "aws-cloud-database",
    title: "AWS Cloud Database Project",
    year: 2026,
    category: "Cloud",
    summary: "A relational database solution designed and deployed on AWS.",
    description:
      "Designed and deployed a relational database solution using AWS cloud services.",
    stack: ["AWS", "SQL"],
    accent: "red",
    status: "shipped",
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    year: 2026,
    category: "Software",
    summary: "A software-inspired interactive engineering archive.",
    description:
      "A software-inspired interactive engineering archive built using Next.js, TypeScript, and Framer Motion.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    accent: "red",
    status: "active",
  },
  {
    slug: "rust-shell",
    title: "Rust Shell",
    year: 2026,
    category: "Systems Programming",
    summary: "A command-line shell built while exploring Rust.",
    description:
      "A command-line shell built while exploring Rust and systems programming concepts.",
    stack: ["Rust", "Linux"],
    accent: "red",
    status: "shipped",
    links: [
    { label: "GitHub", href: "https://github.com/iBlazeX/shell-in-rust" },
  ],
  },
];

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "Systems", label: "Systems" },
  { id: "Cloud", label: "Cloud" },
  { id: "Software", label: "Software" },
  { id: "Systems Programming", label: "Systems Prog." },
] as const;

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

/** Projects whose stack includes a given technology — powers the "Used in" hover. */
export function projectsUsing(tech: string): string[] {
  const t = tech.toLowerCase();
  return PROJECTS.filter((p) => p.stack.some((s) => s.toLowerCase() === t)).map((p) => p.title);
}
