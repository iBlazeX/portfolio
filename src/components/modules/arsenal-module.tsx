"use client";

import { motion } from "framer-motion";
import { ModuleFrame } from "./module-frame";
import { SectionTitle } from "@/components/ui/section-title";
import { Tag } from "@/components/ui/pill";
import { TECH_GROUPS, TOOLKIT } from "@/content/arsenal";
import { PROFILE } from "@/content/profile";
import type { TechGroup } from "@/content/types";
import { riseItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ArsenalModule() {
  return (
    <ModuleFrame>
      <div className="mx-auto max-w-6xl">
        <SectionTitle>Capabilities</SectionTitle>
        <p className="mt-4 max-w-xl text-secondary">
The technologies I reach for, grouped by how central they are to my work.
        </p>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {TECH_GROUPS.map((group) => (
            <ArsenalCard key={group.id} group={group} />
          ))}
        </div>

        {/* Toolkit inventory */}
        <motion.div variants={riseItem} className="mt-5">
          <div className="panel-surface clip-notch relative p-6">
            <CornerTicks />
            <div className="mb-5 flex items-center gap-3">
              <span className="h-3 w-1.5 clip-slash bg-red" />
              <span className="font-mono text-xs text-muted">
                The inventory — full toolkit
              </span>
            </div>
            <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {TOOLKIT.map((section) => (
                <div key={section.label}>
                  <div className="mb-2 font-mono text-xs text-red">
                    {section.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {section.items.map((t) => (
                      <Tag key={t} className="border-line text-secondary">
                        {t}
                      </Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Currently learning */}
        <motion.div variants={riseItem} className="mt-5">
          <div className="panel-surface clip-notch relative p-6">
            <CornerTicks />
            <div className="mb-4 flex items-center gap-3">
              <span className="h-3 w-1.5 clip-slash bg-red" />
              <span className="font-mono text-xs text-muted">
                In training — currently learning
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {PROFILE.currentlyLearning.map((t) => (
                <Tag key={t} className="border-red/35 text-primary">
                  {t}
                </Tag>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Verified coursework */}
        <motion.div variants={riseItem} className="mt-5">
          <div className="panel-surface clip-notch relative p-6">
            <CornerTicks />
            <div className="mb-4 flex items-center gap-3">
              <span className="h-3 w-1.5 clip-slash bg-red" />
              <span className="font-mono text-xs text-muted">
                Certified Coursework —{" "}
                <a
                  href="https://www.boot.dev/u/iblaze"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red transition-colors hover:text-primary"
                >
                  Boot.dev
                </a>{" "}
                · seven courses, ~138 hours
              </span>
            </div>
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROFILE.coursework.map((c) => (
                <div key={c.course}>
                  <div className="text-sm font-medium text-primary">
                    {c.course}
                    <span className="ml-2 font-mono text-[10px] text-muted">{c.hours}h</span>
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-secondary">
                    {c.topics.join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </ModuleFrame>
  );
}

/** An engineered capability module — layered construction with a calm, precise
 *  hover: only the borders and technical accents brighten, nothing moves. */
function ArsenalCard({ group }: { group: TechGroup }) {
  return (
    <motion.div variants={riseItem}>
      <div className="group panel-surface clip-notch relative h-full overflow-hidden transition-colors duration-[var(--dur-base)] hover:border-[color-mix(in_oklab,var(--color-red)_45%,transparent)]">
        {/* layered inner frame + brightening accents */}
        <div className="pointer-events-none absolute inset-[5px] border border-line/60 opacity-50 transition-opacity duration-[var(--dur-base)] group-hover:opacity-100" />
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-red/60 via-red/15 to-transparent transition-colors duration-[var(--dur-base)] group-hover:from-red group-hover:via-red/40" />
        <CornerTicks />

        {/* header */}
        <div className="relative border-b border-line px-5 pb-4 pt-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-mono text-[10px] text-muted">
                {group.code}
              </div>
              <h3 className="mt-1 font-poster text-2xl uppercase text-primary">
                {group.title}
              </h3>
            </div>
            <span
              aria-hidden
              className="text-stroke-accent select-none font-poster text-4xl leading-none opacity-70"
            >
              {group.id}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted">{group.description}</p>
        </div>

        {/* chips */}
        <div className="relative space-y-4 px-5 py-5">
          <ChipRow label="Core" tech={group.primary} primary />
          <ChipRow label="Focus" tech={group.secondary} />
        </div>
      </div>
    </motion.div>
  );
}

function ChipRow({ label, tech, primary }: { label: string; tech: string[]; primary?: boolean }) {
  return (
    <div>
      <div
        className={cn(
          "mb-2 font-mono text-xs",
          primary ? "text-red" : "text-muted",
        )}
      >
        {label}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {tech.map((t) => (
          <TechChip key={t} name={t} primary={primary} />
        ))}
      </div>
    </div>
  );
}

/** A tech chip. */
function TechChip({ name, primary }: { name: string; primary?: boolean }) {
  return (
    <span
      className={cn(
        "clip-chip inline-flex cursor-default items-center px-2.5 py-1",
        "font-mono text-[11px] tracking-wide transition-colors",
        primary
          ? "border border-red/40 bg-red/10 text-primary hover:border-red/70"
          : "border border-line text-secondary hover:border-secondary hover:text-primary",
      )}
    >
      {name}
    </span>
  );
}

/** Small technical corner brackets — engineered panel detail. */
function CornerTicks() {
  const base = "pointer-events-none absolute h-2.5 w-2.5 border-red/50";
  return (
    <>
      <span className={`${base} left-1.5 top-1.5 border-l border-t`} />
      <span className={`${base} bottom-1.5 right-1.5 border-b border-r`} />
    </>
  );
}
