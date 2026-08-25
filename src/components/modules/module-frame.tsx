"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { staggerParent } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Wraps every module: owns internal scroll (the page itself never scrolls)
 * and drives the staggered child reveal. The crossfade/exit between modules
 * is owned by ModuleStage, so this only animates on enter.
 */
export function ModuleFrame({
  children,
  className,
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <motion.div
      variants={staggerParent()}
      initial="initial"
      animate="enter"
      className={cn(
        "mask-fade-y h-full min-h-0 overflow-y-auto overflow-x-hidden",
        padded && "px-6 pb-8 pt-2 md:px-10 md:pb-10 md:pt-3",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
