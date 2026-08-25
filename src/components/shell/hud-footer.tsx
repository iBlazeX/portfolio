"use client";

import { getModule } from "@/content/modules";
import { useApp } from "@/lib/app-state";
import { PROFILE } from "@/content/profile";
import { cn } from "@/lib/utils";

const PROMPTS: { keys: string; label: string }[] = [
  { keys: "1–5", label: "Navigate" },
  { keys: "⏎", label: "Select" },
  { keys: "Ctrl K", label: "Search" },
  { keys: "Esc", label: "Back" },
];

/** HUD command legend — the button prompts a game menu shows along the bottom. */
export function HudFooter() {
  const { activeModule } = useApp();
  const mod = getModule(activeModule);

  return (
    <footer className="flex h-11 shrink-0 items-center justify-between gap-4 px-6 md:px-10">
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
        <span
          className="clip-chip flex items-center gap-1.5 border px-2.5 py-1"
          style={{
            borderColor: "color-mix(in oklab, var(--color-green) 45%, transparent)",
            color: "var(--color-green)",
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-green"
            style={{ boxShadow: "0 0 6px var(--color-green)" }}
          />
          {PROFILE.status === "available" ? "Online" : PROFILE.status}
        </span>
        <span className="hidden text-muted sm:inline">
          SECTOR <span className="text-secondary">{mod.glyph}</span>
        </span>
      </div>

      <ul className="flex items-center gap-1.5 md:gap-2">
        {PROMPTS.map((p) => (
          <li
            key={p.keys}
            className={cn(
              "clip-chip flex items-center gap-1.5 border border-line bg-surface/50 px-2.5 py-1",
              "font-mono text-[10px] uppercase tracking-widest",
            )}
          >
            <span className="text-cyan">{p.keys}</span>
            <span className="hidden text-muted sm:inline">{p.label}</span>
          </li>
        ))}
      </ul>
    </footer>
  );
}
