"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/app-state";
import { useSound } from "@/lib/use-sound";
import { EASE } from "@/lib/motion";
import { PROFILE } from "@/content/profile";
import { Kbd } from "@/components/ui/kbd";

const BOOT_LINES = [
  "initializing interface kernel…",
  "mounting design tokens…",
  "calibrating motion system…",
  "loading archive index…",
  "establishing transmission link…",
  "ready.",
];

/** Boot sequence → Entry screen. Owns the pre-app cinematic. */
export function BootEntry() {
  const { phase, enter } = useApp();
  const play = useSound();
  const [line, setLine] = useState(0);

  useEffect(() => {
    if (phase !== "boot") return;
    const id = setInterval(() => setLine((l) => Math.min(l + 1, BOOT_LINES.length)), 380);
    return () => clearInterval(id);
  }, [phase]);

  // Enter on key / click while on the entry screen.
  useEffect(() => {
    if (phase !== "entry") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        play("open");
        enter();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, enter, play]);

  if (phase === "app") return null;

  return (
    <AnimatePresence>
      <motion.div
        key="veil"
        className="fixed inset-0 z-[150] flex items-center justify-center bg-bg"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, filter: "blur(8px)" }}
        transition={{ duration: 0.6, ease: EASE.inOutQuart }}
      >
        {phase === "boot" ? (
          <div className="w-[min(90vw,520px)] font-mono text-xs">
            <div className="mb-6 flex items-center gap-3 text-red">
              <span className="h-2 w-2 rounded-full bg-red" />
              {PROFILE.appName.toUpperCase()} · ENGINEERING PORTFOLIO
            </div>
            <ul className="space-y-1.5">
              {BOOT_LINES.slice(0, line).map((l, i) => (
                <motion.li
                  key={l}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex gap-2 text-secondary"
                >
                  <span className="text-muted">›</span>
                  <span>{l}</span>
                  {i === BOOT_LINES.length - 1 && <span className="text-green">✓</span>}
                </motion.li>
              ))}
            </ul>
          </div>
        ) : (
          <EntryScreen onEnter={() => { play("open"); enter(); }} />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function EntryScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.button
      onClick={onEnter}
      data-cursor="Start"
      className="group relative flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE.outExpo }}
    >
      {/* diagonal accent bars behind the title */}
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-24 w-[120vw] -translate-x-1/2 -translate-y-8 -skew-y-6 opacity-70"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, var(--color-cyan) 14%, transparent) 45%, transparent 70%)",
        }}
      />
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-16 w-[120vw] -translate-x-1/2 translate-y-10 -skew-y-6 opacity-60"
        style={{
          background:
            "linear-gradient(90deg, transparent 30%, color-mix(in oklab, var(--color-gold) 12%, transparent) 55%, transparent)",
        }}
      />

      <span className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.5em] text-muted">
        <span className="h-3 w-1 clip-slash bg-red" />
        {PROFILE.role}
      </span>

      <span className="relative font-poster text-[clamp(3rem,11vw,8rem)] uppercase leading-[0.85] tracking-tight text-primary">
        <span className="text-glow-cyan">{PROFILE.appName}</span>
        <motion.span
          aria-hidden
          className="absolute inset-0 -z-10 blur-2xl"
          animate={{ opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 5, repeat: Infinity }}
          style={{ color: "var(--color-red)" }}
        >
          {PROFILE.appName}
        </motion.span>
      </span>

      <span className="mt-8 max-w-md text-sm text-secondary">{PROFILE.subtitle}</span>

      <motion.span
        className="mt-12 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-secondary transition-colors group-hover:text-cyan"
        animate={{ opacity: [1, 0.45, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-cyan">▸▸</span>
        Press <Kbd>Enter</Kbd> to start
        <span className="text-cyan">◂◂</span>
      </motion.span>
    </motion.button>
  );
}
