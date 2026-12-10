import type { LucideIcon } from "lucide-react";

export type AccentKey = "cyan" | "gold" | "purple" | "red" | "green";

export type ModuleId =
  | "profile"
  | "archive"
  | "arsenal"
  | "journal"
  | "transmission";

export interface ModuleDef {
  id: ModuleId;
  index: string; // "01".."07" — editorial numbering
  label: string;
  glyph: string; // short code shown in status bar
  description: string;
  icon: LucideIcon;
  accent: AccentKey;
}

export interface Project {
  slug: string;
  billing?: number; // résumé ranking
  title: string;
  year?: number;
  category: string;
  summary: string;
  description: string;
  stack: string[];
  accent: AccentKey;
  status: "completed" | "active" | "archived" | "learning";
  metrics?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
}

export interface JournalPost {
  slug: string;
  title: string;
  date: string; // ISO
  readingMinutes: number;
  excerpt: string;
  tags: string[];
  body: string; // lightweight markdown-ish body
}

/** An Arsenal module — technologies grouped by Primary / Secondary as chips. */
export interface TechGroup {
  id: string; // "I" | "II" | "III" — module identifier
  code: string; // "MODULE 01" style identifier
  title: string;
  description: string;
  primary: string[];
  secondary: string[];
}

/** A labelled toolkit section (Languages, Frontend, …). */
export interface ToolkitSection {
  label: string;
  items: string[];
}
