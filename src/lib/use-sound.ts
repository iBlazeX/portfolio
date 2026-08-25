"use client";

import { useCallback, useRef } from "react";
import { useSettings } from "./settings";

type Cue = "move" | "select" | "back" | "open";

const CUES: Record<Cue, { freq: number; type: OscillatorType; dur: number }> = {
  move: { freq: 420, type: "sine", dur: 0.05 },
  select: { freq: 660, type: "triangle", dur: 0.09 },
  back: { freq: 300, type: "sine", dur: 0.07 },
  open: { freq: 540, type: "square", dur: 0.12 },
};

/** Tiny synthesized UI sound cues. Respects the sound setting; no assets. */
export function useSound() {
  const { sound } = useSettings();
  const ctxRef = useRef<AudioContext | null>(null);

  return useCallback(
    (cue: Cue) => {
      if (!sound) return;
      try {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        const ctx = (ctxRef.current ??= new AC());
        if (ctx.state === "suspended") void ctx.resume();
        const { freq, type, dur } = CUES[cue];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + dur + 0.02);
      } catch {
        /* audio not available — silently ignore */
      }
    },
    [sound],
  );
}
