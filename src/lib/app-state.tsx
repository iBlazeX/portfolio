"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type { ModuleId } from "@/content/types";
import { DEFAULT_MODULE, MODULES } from "@/content/modules";

export type Phase = "boot" | "entry" | "app";

interface AppState {
  phase: Phase;
  enter: () => void;
  activeModule: ModuleId;
  setModule: (id: ModuleId) => void;
  /** Detail overlays keyed by kind. */
  detail: { kind: "project" | "post"; slug: string } | null;
  openDetail: (kind: "project" | "post", slug: string) => void;
  closeDetail: () => void;
  paletteOpen: boolean;
  setPaletteOpen: Dispatch<SetStateAction<boolean>>;
  cycleModule: (dir: 1 | -1) => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("boot");
  const [activeModule, setActive] = useState<ModuleId>(DEFAULT_MODULE);
  const [detail, setDetail] = useState<AppState["detail"]>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const setModule = useCallback((id: ModuleId) => {
    setDetail(null);
    setActive(id);
  }, []);

  const cycleModule = useCallback((dir: 1 | -1) => {
    setActive((cur) => {
      const i = MODULES.findIndex((m) => m.id === cur);
      const next = (i + dir + MODULES.length) % MODULES.length;
      return MODULES[next].id;
    });
    setDetail(null);
  }, []);

  const value = useMemo<AppState>(
    () => ({
      phase,
      enter: () => setPhase("app"),
      activeModule,
      setModule,
      detail,
      openDetail: (kind, slug) => setDetail({ kind, slug }),
      closeDetail: () => setDetail(null),
      paletteOpen,
      setPaletteOpen,
      cycleModule,
    }),
    [phase, activeModule, setModule, detail, paletteOpen, cycleModule],
  );

  // Advance from boot → entry after the boot sequence plays.
  useEffect(() => {
    if (phase !== "boot") return;
    const t = setTimeout(() => setPhase("entry"), 2600);
    return () => clearTimeout(t);
  }, [phase]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
