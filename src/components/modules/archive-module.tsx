"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowLeft } from "lucide-react";
import { ModuleFrame } from "./module-frame";
import { SectionTitle } from "@/components/ui/section-title";
import { ProjectCard } from "./project-card";
import { Panel } from "@/components/ui/panel";
import { Tag, StatusPill } from "@/components/ui/pill";
import { Button } from "@/components/ui/button";
import { PROJECTS, PROJECT_CATEGORIES, getProject } from "@/content/projects";
import { useApp } from "@/lib/app-state";
import { useSound } from "@/lib/use-sound";
import { cn } from "@/lib/utils";
import { EASE, staggerParent } from "@/lib/motion";
import { accentStyle } from "@/lib/accent";

export function ArchiveModule() {
  const { detail, openDetail, closeDetail } = useApp();
  const play = useSound();
  const [cat, setCat] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const catOk = cat === "all" || p.category === cat;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [cat, query]);

  const active = detail?.kind === "project" ? getProject(detail.slug) : undefined;

  return (
    <ModuleFrame>
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle>
            Selected Work
          </SectionTitle>
          <div className="flex items-center gap-2 rounded-[var(--radius-card)] border border-line bg-surface-2/60 px-3">
            <Search className="h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="h-9 w-40 bg-transparent text-sm text-primary outline-none placeholder:text-muted"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Clear search">
                <X className="h-3.5 w-3.5 text-muted hover:text-secondary" />
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                play("move");
                setCat(c.id);
              }}
              className={cn(
                "rounded-[var(--radius-pill)] border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-colors",
                cat === c.id
                  ? "border-cyan/50 bg-cyan/10 text-cyan"
                  : "border-line text-secondary hover:text-primary",
              )}
            >
              {c.label}
            </button>
          ))}
          <span className="ml-auto self-center font-mono text-[10px] uppercase tracking-widest text-muted">
            {filtered.length} / {PROJECTS.length}
          </span>
        </div>

        {/* Grid */}
        <motion.div
          key={cat + query}
          variants={staggerParent(0.05)}
          initial="initial"
          animate="enter"
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <ProjectCard
                key={p.slug}
                project={p}
                onOpen={() => {
                  play("select");
                  openDetail("project", p.slug);
                }}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detail overlay */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="absolute inset-0 z-30 flex justify-end bg-bg/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDetail}
          >
            <motion.div
              className="h-full w-full max-w-xl overflow-y-auto border-l border-line bg-surface p-8"
              style={accentStyle(active.accent)}
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE.outExpo }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeDetail}
                className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted hover:text-secondary"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to archive
              </button>
              <div className="flex items-center gap-3">
                <StatusPill accent={active.accent}>{active.status}</StatusPill>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {active.category} · {active.year}
                </span>
              </div>
              <h2 className="mt-4 font-display text-4xl font-semibold text-primary">
                {active.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-secondary">
                {active.description}
              </p>

              {active.metrics && (
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {active.metrics.map((m) => (
                    <Panel key={m.label} className="p-4">
                      <div
                        className="font-display text-2xl font-semibold"
                        style={{ color: "var(--accent)" }}
                      >
                        {m.value}
                      </div>
                      <div className="mt-1 font-mono text-[9px] uppercase tracking-widest text-muted">
                        {m.label}
                      </div>
                    </Panel>
                  ))}
                </div>
              )}

              <div className="mt-8">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted">
                  Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </div>

              {active.links && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {active.links.map((l) => (
                    <Button key={l.label} variant="solid" onClick={() => window.open(l.href, "_blank", "noopener")}>
                      {l.label}
                    </Button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ModuleFrame>
  );
}
