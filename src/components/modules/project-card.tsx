"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { Tag } from "@/components/ui/pill";
import { accentStyle } from "@/lib/accent";
import { riseItem } from "@/lib/motion";

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <motion.button
      layout
      variants={riseItem}
      onClick={onOpen}
      data-cursor="Open"
      style={accentStyle(project.accent)}
      className="group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface/60 p-5 text-left transition-colors hover:border-[color-mix(in_oklab,var(--accent)_50%,transparent)]"
    >
      {/* accent light on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
        style={{ background: "var(--accent)" }}
      />
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
          {project.category}
        </span>
        <span className="font-mono text-[10px] text-muted">{project.year}</span>
      </div>
      <h3 className="font-display text-xl font-medium text-primary">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-secondary">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 3).map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
        {project.stack.length > 3 && <Tag>+{project.stack.length - 3}</Tag>}
      </div>
      <div
        className="mt-4 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest opacity-0 transition-opacity group-hover:opacity-100"
        style={{ color: "var(--accent)" }}
      >
        Inspect <ArrowUpRight className="h-3 w-3" />
      </div>
    </motion.button>
  );
}
