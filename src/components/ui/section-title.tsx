"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { maskReveal } from "@/lib/motion";
import type { ReactNode } from "react";

/** Oversized editorial module title with a mask-reveal and index kicker. */
export function SectionTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("select-none", className)}>
      <motion.h1
        variants={maskReveal}
        className="-skew-x-3 font-poster text-[clamp(2.8rem,6.5vw,5rem)] uppercase leading-[0.86] tracking-tight text-primary"
      >
        {children}
      </motion.h1>
    </div>
  );
}
