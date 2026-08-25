"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Clock3 } from "lucide-react";
import { ModuleFrame } from "./module-frame";
import { SectionTitle } from "@/components/ui/section-title";
import { Panel } from "@/components/ui/panel";
import { Tag } from "@/components/ui/pill";
import { Prose } from "./prose";
import { JOURNAL, getPost } from "@/content/journal";
import { useApp } from "@/lib/app-state";
import { useSound } from "@/lib/use-sound";
import { riseItem, EASE } from "@/lib/motion";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function JournalModule() {
  const { detail, openDetail, closeDetail } = useApp();
  const play = useSound();
  const active = detail?.kind === "post" ? getPost(detail.slug) : undefined;

  return (
    <ModuleFrame>
      <div className="mx-auto max-w-4xl">
        <SectionTitle>
          Field Notes
        </SectionTitle>

        <div className="mt-8 space-y-3">
          {JOURNAL.map((post) => (
            <motion.button
              key={post.slug}
              variants={riseItem}
              onClick={() => {
                play("select");
                openDetail("post", post.slug);
              }}
              data-cursor="Read"
              className="group block w-full text-left"
            >
              <Panel className="flex flex-col gap-3 p-5 transition-colors hover:border-cyan/40 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <div className="mb-1.5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-muted">
                    <span>{formatDate(post.date)}</span>
                    <span className="flex items-center gap-1">
                      <Clock3 className="h-3 w-3" /> {post.readingMinutes} min
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-medium text-primary transition-colors group-hover:text-cyan">
                    {post.title}
                  </h3>
                  <p className="mt-1 truncate text-sm text-secondary">{post.excerpt}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-1.5">
                  {post.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </Panel>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Reader */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="absolute inset-0 z-30 flex justify-center overflow-y-auto bg-bg/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDetail}
          >
            <motion.article
              className="my-10 h-fit w-[min(92vw,720px)] rounded-[var(--radius-panel)] border border-line bg-surface p-8 md:p-10"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE.outExpo }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeDetail}
                className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted hover:text-secondary"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> All notes
              </button>
              <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-muted">
                <span>{formatDate(active.date)}</span>
                <span>·</span>
                <span>{active.readingMinutes} min read</span>
              </div>
              <h1 className="font-display text-3xl font-semibold leading-tight text-primary md:text-4xl">
                {active.title}
              </h1>
              <div className="mt-3 mb-8 flex flex-wrap gap-1.5">
                {active.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <div className="h-px w-full bg-line" />
              <div className="mt-8">
                <Prose body={active.body} />
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </ModuleFrame>
  );
}
