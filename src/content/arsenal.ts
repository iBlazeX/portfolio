import type { TechGroup, ToolkitSection } from "./types";

export const TECH_GROUPS: TechGroup[] = [
  {
    id: "I",
    code: "MODULE 01",
    title: "Engineering",
    description: "Backend services, APIs, and data layers.",
    primary: ["Go", "Python", "Node.js"],
    secondary: ["REST APIs", "Authentication", "JWT", "Agentic AI", "PostgreSQL"],
  },
  {
    id: "II",
    code: "MODULE 02",
    title: "Systems",
    description: "Working closer to the operating system and low-level software.",
    primary: ["Rust", "C", "C++"],
    secondary: ["Memory Management", "Linux", "Automation", "Docker", "Docker Compose"],
  },
  {
    id: "III",
    code: "MODULE 03",
    title: "Agentic AI",
    description: "Coding agents as a daily driver — with the coursework and projects to back it.",
    primary: ["OpenCode", "Hermes", "MCP"],
    secondary: ["Agent Harnesses", "Context Management", "Skills", "Subagents", "Feedback Loops"],
  },
];

export const TOOLKIT: ToolkitSection[] = [
  { label: "Languages", items: ["C", "C++", "Go", "Java", "Python", "Rust", "TypeScript"] },
  { label: "Frontend", items: ["React", "HTML5", "CSS3"] },
  { label: "Backend", items: ["Node.js", "REST APIs", "Authentication", "JWT", "Sessions & Cookies", "OAuth 2.0", "API Keys"] },
  { label: "Databases", items: ["PostgreSQL", "SQLite", "sqlc", "Firebase"] },
  { label: "Cloud", items: ["AWS", "Azure", "GCP"] },
  { label: "Systems", items: ["Linux", "Docker", "Git", "Bash", "Zsh"] },
  { label: "Agentic AI", items: ["OpenCode", "Hermes", "MCP", "Skills", "Subagents"] },
  { label: "Domains", items: ["Backend", "Cloud", "Systems Programming", "Automation"] },
  { label: "Tools", items: ["Zed", "WSL", "GitHub"] },
];
