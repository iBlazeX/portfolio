"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type MotionIntensity = "full" | "reduced" | "off";
export type Accent = "cyan" | "gold" | "purple";

export interface Settings {
  motion: MotionIntensity;
  sound: boolean;
  accent: Accent;
  scanlines: boolean;
}

const DEFAULTS: Settings = {
  motion: "full",
  sound: false,
  accent: "cyan",
  scanlines: true,
};

const STORAGE_KEY = "blazee.settings.v1";

interface SettingsCtx extends Settings {
  set: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  reset: () => void;
  /** Effective motion after honoring the OS reduced-motion preference. */
  motionEnabled: boolean;
}

const Ctx = createContext<SettingsCtx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [systemReduced, setSystemReduced] = useState(false);

  // Hydrate from storage + OS preference (client only).
  useEffect(() => {
    // hydration read deferred a tick — keeps the effect body setState-free
    const id = setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) setSettings({ ...DEFAULTS, ...JSON.parse(raw) });
      } catch {
        /* ignore */
      }
    }, 0);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => {
      clearTimeout(id);
      mq.removeEventListener("change", update);
    };
  }, []);

  // Persist + reflect accent onto the root as a CSS var override.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* ignore */
    }
    const root = document.documentElement;
    root.dataset.accent = settings.accent;
    root.dataset.motion = settings.motion;
    root.dataset.scanlines = String(settings.scanlines);
  }, [settings]);

  const value = useMemo<SettingsCtx>(
    () => ({
      ...settings,
      // Ambient/continuous motion runs only when enabled AND the OS allows it.
      motionEnabled: settings.motion === "full" && !systemReduced,
      set: (key, val) => setSettings((s) => ({ ...s, [key]: val })),
      reset: () => setSettings(DEFAULTS),
    }),
    [settings, systemReduced],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSettings() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
