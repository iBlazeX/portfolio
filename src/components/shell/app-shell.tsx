"use client";

import { motion } from "framer-motion";
import { GameMenu } from "./game-menu";
import { HudHeader } from "./hud-header";
import { HudFooter } from "./hud-footer";
import { HudFrame } from "./hud-frame";
import { ModuleStage } from "./module-stage";
import { SlashTransition } from "@/components/systems/slash-transition";
import { EASE } from "@/lib/motion";

/** Full-bleed game-menu shell: HUD frame, theatrical menu, section stage. */
export function AppShell() {
  return (
    <motion.div
      className="fixed inset-0"
      initial={{ opacity: 0, scale: 1.01 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE.outExpo }}
    >
      <HudFrame />

      <div className="relative flex h-full w-full pl-2 pr-1 md:pl-4">
        <GameMenu />

        {/* angled divider between menu and content */}
        <div
          aria-hidden
          className="my-8 hidden w-px -skew-x-6 bg-gradient-to-b from-transparent via-cyan/25 to-transparent md:block"
        />

        <div className="relative flex min-w-0 flex-1 flex-col pt-4">
          <HudHeader />
          <ModuleStage />
          <HudFooter />
        </div>
      </div>

      <SlashTransition />
    </motion.div>
  );
}
