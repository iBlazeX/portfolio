"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useApp } from "@/lib/app-state";
import { useSettings } from "@/lib/settings";
import { useSound } from "@/lib/use-sound";
import { EASE } from "@/lib/motion";
import { PROFILE } from "@/content/profile";
import { Kbd } from "@/components/ui/kbd";

/** One-beat title card — boot and entry are the same screen. The front door
 *  IS the press-start. */
export function BootEntry() {
  const { phase, enter } = useApp();
  const { motionEnabled } = useSettings();
  const play = useSound();

  // Enter on key / click from the very first frame.
  useEffect(() => {
    if (phase === "app") return;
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
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE.inOutQuart }}
      >
        <TitleCard animate={motionEnabled} onEnter={() => { play("open"); enter(); }} />
      </motion.div>
    </AnimatePresence>
  );
}

function TitleCard({ animate, onEnter }: { animate: boolean; onEnter: () => void }) {
  // shortcut: the accent letter is hardcoded to "Archive"'s i — revisit if appName changes
  const title = PROFILE.appName;
  const head = title.slice(0, 4);
  const accent = title.slice(4, 5);
  const tail = title.slice(5);
  return (
    <motion.button
      onClick={onEnter}
      data-cursor="Start"
      className="group relative flex flex-col items-center text-center"
      initial={animate ? { opacity: 0, y: 16 } : false}
      animate={animate ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: EASE.outExpo }}
    >
      <span className="mb-3 font-mono text-[13px] text-secondary">
        <span className="text-red">▸</span> {PROFILE.codename} presents
      </span>

      <span className="relative block -rotate-2 font-poster text-[clamp(3.5rem,12vw,9rem)] uppercase leading-[0.9] tracking-tight text-primary">
        {/* red slash riding behind the wordmark */}
        <span
          aria-hidden
          className="absolute left-1/2 top-[58%] -z-10 h-[9px] w-[140vw] -translate-x-1/2 -rotate-[5deg] bg-red"
        />
        {head}
        <em className="not-italic text-red" style={{ WebkitTextStroke: "2px var(--color-primary)" }}>
          {accent}
        </em>
        {tail}
        <span
          aria-hidden
          className="absolute inset-0 -z-20"
          style={{ textShadow: "6px 6px 0 color-mix(in oklab, var(--color-red) 88%, transparent)" }}
        >
          {title}
        </span>
      </span>

      <span className="mt-10 flex items-center gap-3 font-mono text-xs text-secondary transition-colors group-hover:text-cyan">
        <span className="text-red">▸▸</span>
        Press <Kbd>Enter</Kbd> to start
        <span className="text-red">◂◂</span>
      </span>

      <span className="mt-5 font-mono text-[10px] text-muted">
        {PROFILE.name} · {PROFILE.role.split("·")[0].trim()}
      </span>
    </motion.button>
  );
}
