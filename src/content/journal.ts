import type { JournalPost } from "./types";

export const BLOG_CATEGORIES = ["Systems", "Linux", "AWS", "Rust", "ROS2", "Programming"];

/** Starter entries — placeholders to replace with real writing. */
export const JOURNAL: JournalPost[] = [
  {
    slug: "getting-into-rust",
    title: "Getting Into Rust",
    date: "2025-12-20",
    readingMinutes: 4,
    excerpt:
      "Notes from picking up Rust: ownership, the borrow checker, and why the constraints are the point.",
    tags: ["Rust", "Systems", "Programming"],
    body: `## Why Rust
I wanted a systems language that made memory bugs hard to write. Rust's ownership model does exactly that, the compiler is strict, but it's on your side.

## The borrow checker
Fighting the borrow checker early feels slow. Then it clicks: you're being forced to make ownership explicit, and the design gets clearer for it.

## Where I'm headed
Next up: async, traits in anger, and building something real; starting with a small shell.`,
  },
  {
    slug: "living-in-the-terminal",
    title: "Living in the Terminal",
    date: "2026-06-24",
    readingMinutes: 3,
    excerpt: "A short note on the tools that make the terminal home - Linux, zsh, and Zed.",
    tags: ["Linux", "Programming"],
    body: `## The setup
Linux, zsh, and a fast editor. The less friction between a thought and a running program, the better.

## Small wins compound
Aliases, a tidy prompt, and muscle-memory keybindings save seconds hundreds of times a day, and keep you in flow.`,
  },
];

export function getPost(slug: string) {
  return JOURNAL.find((p) => p.slug === slug);
}
