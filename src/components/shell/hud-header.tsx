"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Clock } from "./clock";
import { Kbd } from "@/components/ui/kbd";
import { useApp } from "@/lib/app-state";
import { getModule } from "@/content/modules";
import { accentStyle } from "@/lib/accent";
import { EASE } from "@/lib/motion";

/** HUD section header: big poster index + module name that re-announces on
 *  every switch, with a premium control cluster and a live clock readout. */
export function HudHeader() {
  const { activeModule, setPaletteOpen } = useApp();
  const mod = getModule(activeModule);

  return (
    <header className="flex shrink-0 items-center justify-between gap-4 px-6 pb-5 pt-2 md:px-10">
      <div style={accentStyle(mod.accent)} className="flex items-center gap-4 overflow-hidden">
        <span
          aria-hidden
          className="text-stroke font-display text-5xl font-bold leading-none md:text-6xl"
        >
          {mod.index}
        </span>
        <motion.div
          key={activeModule}
          initial={{ opacity: 0, x: -18, skewX: "-8deg" }}
          animate={{ opacity: 1, x: 0, skewX: "0deg" }}
          transition={{ duration: 0.45, ease: EASE.outExpo }}
          className="min-w-0"
        >
          <div className="flex items-center gap-2">
            <span className="h-4 w-6 clip-slash" style={{ background: "var(--accent)" }} />
            <h1 className="font-poster text-2xl uppercase tracking-wide text-primary md:text-4xl">
              {mod.label}
            </h1>
          </div>
          <p className="mt-0.5 truncate font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            {mod.description}
          </p>
        </motion.div>
      </div>

      {/* Control cluster — a premium HUD group, deliberately not OS chrome. */}
      <div className="flex shrink-0 items-center gap-2.5">
        <button
          onClick={() => setPaletteOpen(true)}
          data-cursor="Search"
          aria-label="Open command palette"
          className="clip-chip group hidden items-center gap-2 border border-line bg-surface/70 px-3.5 py-2 text-muted transition-colors hover:border-red/50 hover:text-primary sm:flex"
        >
          <Search className="h-3.5 w-3.5 transition-colors group-hover:text-red" />
          <span className="hidden items-center gap-1 md:flex">
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </span>
        </button>
        <span aria-hidden className="hidden h-6 w-px bg-line sm:block" />
        <div className="hidden flex-col items-end leading-none sm:flex">
          <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-muted">
            Local
          </span>
          <Clock />
        </div>
      </div>
    </header>
  );
}
