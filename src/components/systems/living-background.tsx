"use client";

import { useEffect, useRef } from "react";
import { useSettings } from "@/lib/settings";

// Static film-grain tile (SVG turbulence). No motion — reads as grain, stays calm.
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/></svg>\")";

/**
 * Background: a subtle drifting grid, faint static film grain, and a soft
 * radial light that eases toward the cursor. Almost imperceptible motion —
 * calm when idle, gently responsive on interaction. No particle system.
 */
export function LivingBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { motionEnabled, scanlines } = useSettings();

  // Cursor-reactive radial light — eased toward the pointer via a single rAF.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cur = { x: 50, y: 38 };
    const tgt = { x: 50, y: 38 };
    const apply = () => {
      root.style.setProperty("--mx", `${cur.x}%`);
      root.style.setProperty("--my", `${cur.y}%`);
    };
    apply();

    if (!motionEnabled) return; // reduced motion: static, centered light

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      tgt.x = (e.clientX / window.innerWidth) * 100;
      tgt.y = (e.clientY / window.innerHeight) * 100;
    };
    const loop = () => {
      cur.x += (tgt.x - cur.x) * 0.045;
      cur.y += (tgt.y - cur.y) * 0.045;
      apply();
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [motionEnabled]);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ ["--mx" as string]: "50%", ["--my" as string]: "38%" }}
    >
      {/* base wash */}
      <div className="absolute inset-0 bg-bg" />

      {/* faint grid on a slightly perspective-tilted plane, drifting vertically */}
      <div className="absolute inset-0 overflow-hidden mask-fade-y" style={{ perspective: "1400px" }}>
        <div
          className="bg-grid absolute inset-[-25%] opacity-[0.07]"
          style={{
            transform: "rotateX(16deg) scale(1.12)",
            transformOrigin: "center 35%",
            animation: motionEnabled ? "grid-drift 52s linear infinite" : undefined,
          }}
        />
      </div>

      {/* soft cursor-reactive radial light */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(38vw 38vw at var(--mx) var(--my), color-mix(in oklab, var(--color-red) 12%, transparent), transparent 70%)",
        }}
      />

      {/* deep vignette for focus */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 100% at 50% 0%, transparent 52%, color-mix(in oklab, var(--color-bg) 88%, transparent))",
        }}
      />

      {/* faint static film grain */}
      {scanlines && (
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-soft-light"
          style={{ backgroundImage: GRAIN, backgroundSize: "140px 140px" }}
        />
      )}

      <style>{`
        @keyframes grid-drift {
          from { background-position: 0 0; }
          to   { background-position: 0 46px; }
        }
      `}</style>
    </div>
  );
}
