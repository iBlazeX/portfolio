"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { maskReveal } from "@/lib/motion";
import type { ReactNode } from "react";

/** Oversized editorial module title with a mask-reveal and index kicker. */
export function SectionTitle({
  index,
  kicker,
  children,
  className,
}: {
  index?: string;
  kicker?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("select-none", className)}>
      {kicker && (
        <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-muted">
          {index && <span className="text-cyan">{index}</span>}
          <span className="h-px w-8 bg-line" />
          {kicker}
        </div>
      )}
      <motion.h1
        variants={maskReveal}
        className="-skew-x-3 font-poster text-[clamp(2.8rem,6.5vw,5rem)] uppercase leading-[0.86] tracking-tight text-primary"
      >
        {children}
      </motion.h1>
    </div>
  );
}
