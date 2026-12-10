"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/lib/app-state";
import { useSettings } from "@/lib/settings";
import { EASE } from "@/lib/motion";
import type { ModuleId } from "@/content/types";

/**
 * Section-change wipe. A single solid crimson panel sweeps smoothly across the
 * screen — covering at the midpoint, then clearing — with a thin bone-white
 * leading edge. One motion, smooth easing: decisive but not flashy.
 */
export function SlashTransition() {
  const { activeModule } = useApp();
  const { motionEnabled } = useSettings();
  const [burst, setBurst] = useState<number | null>(null);
  const prev = useRef<ModuleId>(activeModule);

  useEffect(() => {
    if (activeModule === prev.current) return;
    prev.current = activeModule;
    if (!motionEnabled) return; // honor reduced motion — just switch
    // deferred a tick so the effect body itself stays setState-free
    const id = setTimeout(() => setBurst(Date.now()), 0);
    return () => clearTimeout(id);
  }, [activeModule, motionEnabled]);

  // Safety net: clear even if onAnimationComplete never fires (backgrounded tab).
  useEffect(() => {
    if (!burst) return;
    const t = setTimeout(() => setBurst(null), 800);
    return () => clearTimeout(t);
  }, [burst]);

  if (!burst) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] overflow-hidden">
      <motion.div
        key={burst}
        className="absolute -inset-y-8 left-0 w-[130%]"
        initial={{ x: "-135%" }}
        animate={{ x: "135%" }}
        transition={{ duration: 0.62, ease: EASE.inOutQuart }}
        onAnimationComplete={() => setBurst(null)}
        style={{ willChange: "transform" }}
      >
        <div className="absolute inset-0 -skew-x-[14deg] bg-red" />
        {/* bone-white leading edge */}
        <div className="absolute inset-y-0 right-0 w-[6px] -skew-x-[14deg] bg-primary" />
      </motion.div>
    </div>
  );
}
