"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

/**
 * Premium cursor: a small dot that tracks the pointer precisely, while still
 * growing on interactive targets and expanding on click.
 * Fully disabled on touch / coarse pointers.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    const enableFrame = requestAnimationFrame(() => setEnabled(true));
    document.documentElement.classList.add("has-custom-cursor");

    const interactiveSel =
      'a, button, [role="button"], input, textarea, select, [data-magnetic], [data-cursor]';

    const onMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement)?.closest<HTMLElement>(interactiveSel);
      x.set(e.clientX);
      y.set(e.clientY);
      if (target) {
        setHovering(true);
        setLabel(target.getAttribute("data-cursor"));
      } else {
        setHovering(false);
        setLabel(null);
      }
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(enableFrame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
    >
      <span
        className="relative block h-[18px] w-[18px] overflow-hidden rounded-full border transition-[transform,border-color] duration-150 ease-out"
        style={{
          transform: `scale(${hovering ? 2.44 : pressed ? 0.56 : 1})`,
          borderColor: hovering
            ? "color-mix(in oklab, var(--color-cyan) 80%, transparent)"
            : "color-mix(in oklab, var(--color-primary) 55%, transparent)",
        }}
      >
        <span
          className="absolute inset-0 rounded-full transition-opacity duration-150"
          style={{ background: "var(--color-cyan)", opacity: hovering ? 0.1 : 0 }}
        />
      </span>
      <span
        className="absolute rounded-full"
        style={{
          width: 4,
          height: 4,
          background: "var(--color-cyan)",
          boxShadow: "0 0 8px var(--color-cyan)",
          opacity: hovering ? 0 : 1,
        }}
      />
      {label && (
        <span className="absolute left-8 whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-cyan">
          {label}
        </span>
      )}
    </motion.div>
  );
}
