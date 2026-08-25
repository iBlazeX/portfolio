"use client";

import { AnimatePresence } from "framer-motion";
import { AppProvider, useApp } from "@/lib/app-state";
import { SettingsProvider } from "@/lib/settings";
import { LivingBackground } from "@/components/systems/living-background";
import { CustomCursor } from "@/components/systems/custom-cursor";
import { CommandPalette } from "@/components/systems/command-palette";
import { BootEntry } from "@/components/systems/boot-entry";
import { AppShell } from "@/components/shell/app-shell";

function Stage() {
  const { phase } = useApp();
  return (
    <>
      <BootEntry />
      <AnimatePresence>{phase === "app" && <AppShell key="app" />}</AnimatePresence>
      <CommandPalette />
    </>
  );
}

/** Top-level client root: providers + global systems + phase switch. */
export function Root() {
  return (
    <SettingsProvider>
      <AppProvider>
        <LivingBackground />
        <CustomCursor />
        <Stage />
      </AppProvider>
    </SettingsProvider>
  );
}
