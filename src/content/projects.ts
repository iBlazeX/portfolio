import type { Project } from "./types";

/** Mirrors the résumé exactly: three works, ranked by billing. */
export const PROJECTS: Project[] = [
  {
    slug: "http-server-go",
    title: "HTTP Server in Go",
    year: 2026,
    category: "Backend",
    summary: "A dependency-free HTTP server serving eleven REST endpoints with full auth.",
    description:
      "An HTTP server written in Go with no external framework. It serves eleven REST endpoints — chirps CRUD, user auth with login, refresh and revoke, and admin metrics — backed by a PostgreSQL store via sqlc. Built to understand the net/http stack from first principles.",
    stack: ["Go", "net/http", "REST", "PostgreSQL"],
    accent: "red",
    status: "completed",
    billing: 1,
    metrics: [
      { label: "Endpoints", value: "11" },
      { label: "Auth", value: "login, refresh, revoke" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/iBlazeX/http-server-go" }],
  },
  {
    slug: "shell-in-rust",
    title: "Shell in Rust",
    year: 2026,
    category: "Systems Programming",
    summary: "A command-line shell with twelve builtins and interactive execution.",
    description:
      "A custom command shell written in Rust with twelve built-in commands (cd, cat, grep, which, history, and more) and interactive execution. Built while learning systems programming: parsing, process spawning, and the REPL loop underneath every terminal.",
    stack: ["Rust", "CLI", "Systems Programming", "Parsing"],
    accent: "red",
    status: "completed",
    billing: 2,
    metrics: [{ label: "Builtins", value: "12" }],
    links: [{ label: "GitHub", href: "https://github.com/iBlazeX/shell-in-rust" }],
  },
  {
    slug: "poke-sim",
    title: "Pokédex Simulator",
    year: 2026,
    category: "Backend",
    summary: "A Pokedex REPL fetching Pokémon data across all eight generations.",
    description:
      "A Pokémon simulator in Go that fetches Pokémon, moves, types, and encounters across all eight generations (I–VIII) from the PokéAPI, with a REPL interface and three automated tests. Built to practice HTTP clients, caching, and API design in Go.",
    stack: ["Go", "HTTP", "REST APIs", "Testing"],
    accent: "red",
    status: "completed",
    billing: 3,
    metrics: [{ label: "Generations", value: "I – VIII" }],
    links: [{ label: "GitHub", href: "https://github.com/iBlazeX/poke-sim" }],
  },
  {
    slug: "ros2-rca-monitor",
    title: "ROS 2 RCA Monitor",
    year: 2026,
    category: "Systems Programming",
    summary: "Diagnostic monitoring for ROS 2 with dynamic dependency graphs and temporal root-cause analysis.",
    description:
      "Runtime diagnostic monitoring for ROS 2 robotic systems: builds dynamic dependency graphs of the live node graph, performs temporal root-cause analysis over them, and detects missing publishers. Includes fault injection and an evaluation harness.",
    stack: ["Python", "ROS 2", "Graphs", "Runtime Monitoring"],
    accent: "cyan",
    status: "completed",
    billing: 4,
    links: [{ label: "GitHub", href: "https://github.com/iBlazeX/ros2-dynamic-rca-monitor" }],
  },
  {
    slug: "analog-mouse",
    title: "Analog Mouse",
    year: 2026,
    category: "Systems Programming",
    summary: "A Rust tool that remaps keyboard keys into an analog joystick.",
    description:
      "A keyboard-to-analog-joystick remapper written in Rust — turns discrete key presses into smooth, proportional analog input for games and simulators.",
    stack: ["Rust", "CLI", "Input Devices"],
    accent: "gold",
    status: "completed",
    billing: 5,
    links: [{ label: "GitHub", href: "https://github.com/iBlazeX/analog-mouse" }],
  },
  {
    slug: "llm-wiki",
    title: "LLM Wiki",
    year: 2026,
    category: "Backend",
    summary: "An interlinked knowledge base built for LLM agents to read and curate.",
    description:
      "A wiki designed for agents rather than humans: Python tooling that lets LLM agents search, read, and curate interlinked markdown knowledge, so what they learn persists across sessions.",
    stack: ["Python", "Markdown", "LLM Agents"],
    accent: "green",
    status: "active",
    billing: 6,
    links: [{ label: "GitHub", href: "https://github.com/iBlazeX/llm-wiki" }],
  },
];

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "Backend", label: "Backend" },
  { id: "Systems Programming", label: "Systems Programming" },
] as const;

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

