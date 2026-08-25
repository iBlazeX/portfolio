import { User, LayoutGrid, Boxes, BookOpen, Radio } from "lucide-react";
import type { ModuleDef } from "./types";

/** The primary navigation registry. Order here defines nav + shortcuts. */
export const MODULES: ModuleDef[] = [
  {
    id: "profile",
    index: "01",
    label: "Profile",
    glyph: "PROFILE",
    description: "Identity, focus, and current signal.",
    icon: User,
    accent: "red",
  },
  {
    id: "arsenal",
    index: "02",
    label: "Arsenal",
    glyph: "ARSENAL",
    description: "Capabilities and the stack behind them.",
    icon: Boxes,
    accent: "red",
  },
  {
    id: "archive",
    index: "03",
    label: "Projects",
    glyph: "PROJECTS",
    description: "Selected work, filterable by domain.",
    icon: LayoutGrid,
    accent: "red",
  },
  {
    id: "journal",
    index: "04",
    label: "Journal",
    glyph: "JOURNAL",
    description: "Notes, essays, and field reports.",
    icon: BookOpen,
    accent: "red",
  },
  {
    id: "transmission",
    index: "05",
    label: "Transmission",
    glyph: "TRANSMISSION",
    description: "Open a channel.",
    icon: Radio,
    accent: "red",
  },
];

export const DEFAULT_MODULE = MODULES[0].id;

export function getModule(id: string) {
  return MODULES.find((m) => m.id === id) ?? MODULES[0];
}
