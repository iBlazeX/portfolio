"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Premium cursor: a small dot that follows the pointer with a soft spring,
 * grows and locks onto interactive targets (magnetic), and expands on click.
 * Fully disabled on touch / coarse pointers.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });
  const rafTarget = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const interactiveSel =
      'a, button, [role="button"], input, textarea, select, [data-magnetic], [data-cursor]';

    const onMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement)?.closest<HTMLElement>(interactiveSel);
      rafTarget.current = target;
      if (target) {
        const rect = target.getBoundingClientRect();
        // magnetic: bias toward the element center
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        x.set(e.clientX + (cx - e.clientX) * 0.28);
        y.set(e.clientY + (cy - e.clientY) * 0.28);
        setHovering(true);
        setLabel(target.getAttribute("data-cursor"));
      } else {
        x.set(e.clientX);
        y.set(e.clientY);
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
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.span
        className="block rounded-full border"
        animate={{
          width: hovering ? 44 : pressed ? 10 : 18,
          height: hovering ? 44 : pressed ? 10 : 18,
          borderColor: hovering
            ? "color-mix(in oklab, var(--color-cyan) 80%, transparent)"
            : "color-mix(in oklab, var(--color-primary) 55%, transparent)",
          backgroundColor: hovering
            ? "color-mix(in oklab, var(--color-cyan) 10%, transparent)"
            : "transparent",
        }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
      />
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
