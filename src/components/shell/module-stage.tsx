"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/app-state";
import { useSettings } from "@/lib/settings";
import { stageVariants } from "@/lib/motion";
import { ProfileModule } from "@/components/modules/profile-module";
import { ArchiveModule } from "@/components/modules/archive-module";
import { ArsenalModule } from "@/components/modules/arsenal-module";
import { JournalModule } from "@/components/modules/journal-module";
import { TransmissionModule } from "@/components/modules/transmission-module";
import type { ModuleId } from "@/content/types";

const REGISTRY: Record<ModuleId, () => React.ReactElement> = {
  profile: ProfileModule,
  archive: ArchiveModule,
  arsenal: ArsenalModule,
  journal: JournalModule,
  transmission: TransmissionModule,
};

/** Renders exactly one module in the content stage, crossfading on switch. */
export function ModuleStage() {
  const { activeModule, detail, closeDetail } = useApp();
  const { motionEnabled } = useSettings();
  const [displayedModule, setDisplayedModule] = useState(activeModule);
  const Active = REGISTRY[displayedModule];

  // Keep the outgoing module in place until the slash has covered the content
  // stage. The new module's own delayed enter animation then begins as the
  // leading edge clears it, preventing any early content flash.
  useEffect(() => {
    if (activeModule === displayedModule) return;
    const timer = window.setTimeout(
      () => setDisplayedModule(activeModule),
      motionEnabled ? 310 : 0,
    );
    return () => window.clearTimeout(timer);
  }, [activeModule, displayedModule, motionEnabled]);

  // Esc closes any open detail overlay.
  useEffect(() => {
    if (!detail) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDetail();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detail, closeDetail]);

  return (
    <main className="relative min-h-0 flex-1 overflow-hidden">
      {/* Only the displayed module is mounted. It swaps after the wipe covers
          the stage, then remounts to replay its entrance animation. */}
      <motion.div
        key={displayedModule}
        variants={stageVariants}
        initial="initial"
        animate="enter"
        className="absolute inset-0"
      >
        <Active />
      </motion.div>
    </main>
  );
}
