import type { Transition, Variants } from "framer-motion";

/* ============================================================
   Motion tokens — mirror the CSS custom properties so JS and
   CSS animation stay in lockstep. Import these instead of
   writing durations/easings inline.
   ============================================================ */

export const EASE = {
  outExpo: [0.16, 1, 0.3, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
} as const;

export const DUR = {
  fast: 0.18,
  base: 0.32,
  slow: 0.56,
} as const;

export const springSoft: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 34,
  mass: 0.9,
};

/* — Reusable variants ————————————————————————————— */

/** Module stage transition — a cinematic focus-pull: subtle blur + opacity
 *  + a small settle. The `delay` holds the new content hidden until the slash
 *  wipe has crossed, so the wipe reveals the content instead of the content
 *  appearing first. Smooth, not slow; expressive only during the switch. */
export const stageVariants: Variants = {
  initial: { opacity: 0, y: 10, filter: "blur(12px)" },
  enter: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: EASE.outExpo, delay: 0.22 },
  },
  exit: {
    opacity: 0,
    y: -8,
    filter: "blur(8px)",
    transition: { duration: DUR.fast, ease: EASE.inOutQuart },
  },
};

/** Staggered container — reveals children in sequence. */
export const staggerParent = (stagger = 0.06, delayChildren = 0.05): Variants => ({
  initial: {},
  enter: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Item that rises + fades as part of a staggered reveal. */
export const riseItem: Variants = {
  initial: { opacity: 0, y: 16 },
  enter: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE.outExpo } },
};

/** Mask reveal — a wipe that uncovers content from the left. */
export const maskReveal: Variants = {
  initial: { clipPath: "inset(0 100% 0 0)" },
  enter: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: DUR.slow, ease: EASE.outExpo },
  },
};

/** Game-menu entry: a clean vertical settle — no horizontal transform, so the
 *  final resting position is always the layout position (left edge never drifts). */
export const menuItem: Variants = {
  initial: { opacity: 0, y: 10 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.base, ease: EASE.outExpo },
  },
};

/** Simple fade, honoring the base duration. */
export const fade: Variants = {
  initial: { opacity: 0 },
  enter: { opacity: 1, transition: { duration: DUR.base } },
  exit: { opacity: 0, transition: { duration: DUR.fast } },
};
