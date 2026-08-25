"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Send } from "lucide-react";
import { ModuleFrame } from "./module-frame";
import { SectionTitle } from "@/components/ui/section-title";
import { Panel } from "@/components/ui/panel";
import { Input, Textarea } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { CHANNELS, CONTACT } from "@/content/links";
import { useSound } from "@/lib/use-sound";
import { riseItem, EASE } from "@/lib/motion";

export function TransmissionModule() {
  const play = useSound();
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    // No backend: compose a mail draft the visitor sends from their own client.
    const subject = encodeURIComponent(`Transmission from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.open(`mailto:${CONTACT.email}?subject=${subject}&body=${body}`, "_self");
    play("open");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <ModuleFrame>
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* Channels */}
        <motion.div variants={riseItem}>
          <SectionTitle>
            Open a Channel
          </SectionTitle>
          <p className="mt-4 max-w-md text-secondary">{CONTACT.description}</p>
          <div className="mt-8 space-y-2.5">
            {CHANNELS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                data-cursor="Open"
                className="group flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-surface/50 px-4 py-3 transition-colors hover:border-red/40"
              >
                <span className="grid h-9 w-9 place-items-center rounded-md border border-line text-secondary transition-colors group-hover:text-red">
                  <c.icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">
                    {c.label}
                  </span>
                  <span className="block truncate text-sm text-primary">{c.value}</span>
                </span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div variants={riseItem}>
          <Panel notch className="relative overflow-hidden p-6 md:p-8">
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Name" name="name" placeholder="Ada Lovelace" required />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="ada@domain.com"
                  required
                />
              </div>
              <Input label="Subject" name="subject" placeholder="A new interface" />
              <Textarea
                label="Message"
                name="message"
                rows={5}
                placeholder="Tell me what you're building…"
                required
              />
              <div className="flex items-center justify-between pt-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  Encrypted · direct to inbox
                </span>
                <Button type="submit" variant="solid">
                  Transmit <Send className="h-3.5 w-3.5" />
                </Button>
              </div>
            </form>

            <AnimatePresence>
              {sent && (
                <motion.div
                  className="absolute inset-0 grid place-items-center bg-surface/95 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    className="flex flex-col items-center text-center"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.35, ease: EASE.outExpo }}
                  >
                    <span className="mb-4 grid h-14 w-14 place-items-center rounded-full border border-green/50 text-green glow-cyan">
                      <Check className="h-6 w-6" />
                    </span>
                    <p className="font-display text-lg text-primary">Draft opened</p>
                    <p className="mt-1 max-w-xs text-sm text-secondary">
                      Your mail client has a pre-filled draft. Send it and it lands in my inbox.
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </Panel>
        </motion.div>
      </div>

      <motion.div
        variants={riseItem}
        className="mx-auto mt-10 flex max-w-6xl items-center gap-3 text-muted"
      >
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-[10px] uppercase tracking-[0.35em]">
          {CONTACT.signoff}
        </span>
        <span className="h-px flex-1 bg-line" />
      </motion.div>
    </ModuleFrame>
  );
}
