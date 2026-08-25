"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { useApp } from "@/lib/app-state";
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
  const Active = REGISTRY[activeModule];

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
      {/* Only the active module is mounted. The `key` remounts it on switch so
          the enter animation (blur + rise) replays. There is no exit to wait
          on — switching stays instant and reliable regardless of compositing,
          and no modules can leak. */}
      <motion.div
        key={activeModule}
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
