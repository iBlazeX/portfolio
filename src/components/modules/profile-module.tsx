"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileDown, GraduationCap, Trophy } from "lucide-react";
import { ModuleFrame } from "./module-frame";
import { SectionTitle } from "@/components/ui/section-title";
import { Panel } from "@/components/ui/panel";
import { StatusPill, Tag } from "@/components/ui/pill";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/content/profile";
import { riseItem } from "@/lib/motion";
import { useApp } from "@/lib/app-state";

export function ProfileModule() {
	const { setModule } = useApp();
  const [firstName, ...lastName] = PROFILE.name.split(" ");
  return (
    <ModuleFrame>
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.35fr_1fr]">
        {/* Identity */}
        <motion.div variants={riseItem} className="flex flex-col justify-center">
          <div className="mb-5">
            <StatusPill accent="green" pulse>
              {PROFILE.statusLabel}
            </StatusPill>
          </div>
          <SectionTitle className="[&_h1]:leading-[0.96]">
            <span className="block sm:inline">{firstName}</span>{" "}
            <span className="block sm:inline">{lastName.join(" ")}</span>
          </SectionTitle>
					<div className="mt-4 font-mono text-sm text-red">
            {PROFILE.role}
          </div>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-secondary">
            {PROFILE.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="solid" onClick={() => window.open("/resume.pdf", "_blank", "noopener")}>
              View Résumé <FileDown className="h-3.5 w-3.5" />
            </Button>
            <Button onClick={() => setModule("archive")}>
              View Projects <ArrowRight className="h-3.5 w-3.5" />
            </Button>
            <Button onClick={() => setModule("transmission")}>Open Transmission</Button>
          </div>
        </motion.div>

        {/* Bio + interests card */}
        <motion.div variants={riseItem}>
          <Panel notch className="h-full p-6">
            <div className="space-y-4 text-sm leading-relaxed text-secondary">
              {PROFILE.bio.map((p) => (
                <p key={p.slice(0, 16)}>{p}</p>
              ))}
            </div>
            <div className="mt-6">
              <div className="mb-3 font-mono text-xs text-muted">
                Interests
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.interests.map((f) => (
                  <Tag key={f}>{f}</Tag>
                ))}
              </div>
            </div>
          </Panel>
        </motion.div>
      </div>

      {/* Loadout strip */}
      <motion.div variants={riseItem} className="mx-auto mt-6 max-w-6xl">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {PROFILE.loadout.map((s) => (
            <Panel key={s.label} className="p-5">
              <div className="font-mono text-xs text-muted">
                {s.label}
              </div>
              <div className="mt-1 font-display text-xl font-semibold text-primary">
                {s.value}
              </div>
            </Panel>
          ))}
        </div>
      </motion.div>

      {/* Education */}
      <motion.div variants={riseItem} className="mx-auto mt-6 max-w-6xl">
        <Panel className="flex items-center gap-4 p-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center border border-line text-red">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-medium text-primary">{PROFILE.education.degree}</div>
            <div className="mt-0.5 font-mono text-[11px] text-muted">
              {PROFILE.education.institution}, {PROFILE.education.duration} — CGPA {PROFILE.education.cgpa}
            </div>
          </div>
        </Panel>

      {/* Record of work — achievements & certifications */}
      <motion.div variants={riseItem} className="mx-auto mt-6 max-w-6xl">
        <Panel notch className="p-5">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs text-muted">
            <Trophy className="h-3.5 w-3.5 text-red" /> Record of achievement
          </div>
          <ul className="space-y-2.5">
            {PROFILE.achievements.map((a) => (
              <li key={a.label} className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium text-primary">{a.label}</span>
                <span className="text-right text-secondary">{a.value}</span>
              </li>
            ))}
          </ul>
        </Panel>

      </motion.div>

      </motion.div>
    </ModuleFrame>
  );
}
