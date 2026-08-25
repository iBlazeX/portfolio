"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { MODULES } from "@/content/modules";
import { useApp } from "@/lib/app-state";
import { useSound } from "@/lib/use-sound";
import { cn } from "@/lib/utils";
import { accentStyle } from "@/lib/accent";
import { menuItem, staggerParent } from "@/lib/motion";
import { PROFILE } from "@/content/profile";

/**
 * The main menu — a Persona-style theatrical list. The active entry enlarges,
 * skews, gains an accent tab + ghosted poster-number; others recede. This is
 * the centerpiece of the interface, not a utility rail.
 */
export function GameMenu() {
  const { activeModule, setModule, paletteOpen } = useApp();
  const play = useSound();

  // Number-key shortcuts 1..7.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (paletteOpen) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= MODULES.length) {
        play("move");
        setModule(MODULES[n - 1].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setModule, play, paletteOpen]);

  return (
    <nav className="flex w-[84px] shrink-0 flex-col gap-1 py-6 md:w-[300px] md:py-8">
      {/* brand */}
      <div className="mb-6 hidden items-center gap-3 px-7 md:flex">
        <span className="h-6 w-1 clip-slash bg-red" style={{ boxShadow: "0 0 12px var(--color-red)" }} />
        <span className="font-poster text-xl tracking-[0.3em] text-primary">
          {PROFILE.codename}
        </span>
      </div>

      <motion.ul
        variants={staggerParent(0.05)}
        initial="initial"
        animate="enter"
        className="flex flex-1 flex-col justify-center gap-0.5"
      >
        {MODULES.map((m) => {
          const active = m.id === activeModule;
          return (
            <motion.li key={m.id} variants={menuItem}>
              <button
                onClick={() => {
                  if (!active) play("select");
                  setModule(m.id);
                }}
                onMouseEnter={() => !active && play("move")}
                data-cursor={m.label}
                aria-current={active ? "page" : undefined}
                style={accentStyle(m.accent)}
                className="group relative flex w-full items-center py-2.5 pl-4 pr-3 text-left md:pl-7"
              >
                {/* active accent tab */}
                {active && (
                  <motion.span
                    layoutId="menu-tab"
                    className="clip-tab absolute inset-y-1 left-0 -z-10"
                    style={{
                      width: "100%",
                      background:
                        "linear-gradient(90deg, color-mix(in oklab, var(--accent) 26%, transparent), transparent 78%)",
                      borderLeft: "3px solid var(--accent)",
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}

                {/* ghosted poster number for the active row */}
                {active && (
                  <span
                    aria-hidden
                    className="text-stroke-accent pointer-events-none absolute right-3 font-display text-4xl font-bold leading-none opacity-40 md:text-5xl"
                  >
                    {m.index}
                  </span>
                )}

                <m.icon
                  className={cn(
                    "h-[18px] w-[18px] shrink-0 transition-colors md:hidden",
                    active ? "" : "text-secondary group-hover:text-primary",
                  )}
                  style={active ? { color: "var(--accent)" } : undefined}
                />

                <span className="hidden min-w-0 flex-1 md:block">
                  {/* Left edge stays fixed across states: no skew/translate on
                      the active item — only size, weight, and color change. */}
                  {/* Left edge is fixed: text-left + constant padding. Active
                      gains italic + size + color only — layout box never moves. */}
                  <span
                    className={cn(
                      "block font-poster uppercase leading-none tracking-wide transition-colors duration-[var(--dur-fast)]",
                      active
                        ? "text-3xl italic"
                        : "text-xl text-secondary group-hover:translate-x-0.5 group-hover:text-primary",
                    )}
                    style={active ? { color: "var(--accent)", textShadow: "0 0 22px color-mix(in oklab, var(--accent) 55%, transparent)" } : undefined}
                  >
                    {m.label}
                  </span>
                  <span
                    className={cn(
                      "block font-mono text-[10px] uppercase tracking-[0.3em] transition-colors",
                      active ? "text-red" : "text-muted",
                    )}
                  >
                    Section {m.index}
                  </span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </motion.ul>
    </nav>
  );
}
