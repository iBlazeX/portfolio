"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/lib/app-state";

/**
 * Layered HUD backdrop. Most layers are static; pointer effects are capped and
 * use a maximum of six short-lived DOM particles.
 */
export function LivingBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const { phase } = useApp();
  const interactiveBackground = phase === "app";

  useEffect(() => {
    const root = rootRef.current;
    const trail = trailRef.current;
    if (!root || !trail || !interactiveBackground || !window.matchMedia("(pointer: fine)").matches) return;

    let lastReveal = 0;
    let lastParticle = 0;
    const onMove = (event: PointerEvent) => {
      const now = performance.now();
      if (now - lastReveal >= 22) {
        lastReveal = now;
        root.style.setProperty("--reveal-x", `${event.clientX}px`);
        root.style.setProperty("--reveal-y", `${event.clientY}px`);
      }

      if (now - lastParticle < 110) return;
      lastParticle = now;
      if (trail.childElementCount >= 6) trail.firstElementChild?.remove();

      const particle = document.createElement("span");
      particle.className = "bg-trail-particle";
      particle.style.left = `${event.clientX}px`;
      particle.style.top = `${event.clientY}px`;
      particle.style.setProperty("--trail-x", `${Math.round((Math.random() - 0.5) * 30)}px`);
      particle.style.setProperty("--trail-y", `${Math.round(14 + Math.random() * 20)}px`);
      particle.addEventListener("animationend", () => particle.remove(), { once: true });
      trail.appendChild(particle);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [interactiveBackground]);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ ["--reveal-x" as string]: "50vw", ["--reveal-y" as string]: "50vh" }}
    >
      <div className="absolute inset-0 bg-bg" />

      {/* Base red depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(72% 62% at 48% 18%, color-mix(in oklab, var(--color-red) 15%, transparent), transparent 68%), radial-gradient(55% 45% at 88% 72%, color-mix(in oklab, var(--color-red) 7%, transparent), transparent 72%)",
        }}
      />

      {/* Layer 1: soft static film grain (2%). */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in oklab, var(--color-primary) 65%, transparent) 0.45px, transparent 0.7px), radial-gradient(color-mix(in oklab, var(--color-red) 48%, transparent) 0.35px, transparent 0.6px), radial-gradient(color-mix(in oklab, var(--color-primary) 30%, transparent) 0.3px, transparent 0.55px)",
          backgroundPosition: "0 0, 3px 5px, 7px 2px",
          backgroundSize: "11px 13px, 17px 19px, 23px 29px",
        }}
      />

      {/* Layer 2: original perspective grid, oversized and vertically faded. */}
      <div className="absolute inset-0 overflow-hidden mask-fade-y" style={{ perspective: "1400px" }}>
        <div
          className="bg-grid absolute inset-[-25%] opacity-[0.07]"
          style={{ transform: "rotateX(16deg) scale(1.12)", transformOrigin: "center 35%" }}
        />
      </div>

      {/* Layer 3: large translucent Persona-style bands, kept static. */}
      <div className="absolute -left-[15%] top-[22%] h-32 w-[140%] -skew-y-6 bg-red/3" />
      <div className="absolute -left-[12%] top-[39%] h-16 w-[140%] -skew-y-6 bg-red/[0.012]" />

      {/* Cursor reveal, shared by the red hue and the background mask. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(32vw circle at var(--reveal-x) var(--reveal-y), color-mix(in oklab, var(--color-red) 5%, transparent) 0%, color-mix(in oklab, var(--color-red) 3%, transparent) 34%, color-mix(in oklab, var(--color-bg) 20%, transparent) 58%, color-mix(in oklab, var(--color-bg) 62%, transparent) 100%)",
        }}
      />

      {/* Layer 5: maximum six small, short-lived cursor trail particles. */}
      <div ref={trailRef} className="absolute inset-0" />

      {/* Layer 6: rare stepped glints at construction-line intersections. */}
      {interactiveBackground && (
        <>
          <span className="bg-intersection-glint absolute left-[13.5%] top-[31%]" style={{ animationDelay: "-1s" }} />
          <span className="bg-intersection-glint absolute left-[58%] top-[67%]" style={{ animationDelay: "-4s" }} />
          <span className="bg-intersection-glint absolute left-[83%] top-[22%]" style={{ animationDelay: "-7s" }} />
        </>
      )}

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .bg-trail-particle, .bg-intersection-glint { animation: none; }
        }
        @keyframes trail-fade {
          from { opacity: 0.68; transform: translate3d(-50%, -50%, 0) scale(1); }
          to { opacity: 0; transform: translate3d(calc(-50% + var(--trail-x)), calc(-50% + var(--trail-y)), 0) scale(0.2); }
        }
        @keyframes intersection-glint {
          0%, 88%, 100% { opacity: 0; transform: scale(0.45); }
          90% { opacity: 0.8; transform: scale(1); }
          93% { opacity: 0; transform: scale(1.3); }
        }
        .bg-trail-particle {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 999px;
          background: var(--color-red);
          box-shadow: 0 0 5px color-mix(in oklab, var(--color-red) 72%, transparent);
          animation: trail-fade 620ms ease-out forwards;
        }
        .bg-intersection-glint {
          width: 4px;
          height: 4px;
          border-radius: 999px;
          background: var(--color-red);
          box-shadow: 0 0 8px var(--color-red);
          animation: intersection-glint 12s steps(1, end) infinite;
        }
      `}</style>
    </div>
  );
}
