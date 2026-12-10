"use client";

import { useEffect } from "react";
import { Command } from "cmdk";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { MODULES } from "@/content/modules";
import { CHANNELS } from "@/content/links";
import { PROJECTS } from "@/content/projects";
import { useApp } from "@/lib/app-state";
import { useSettings } from "@/lib/settings";
import { useSound } from "@/lib/use-sound";
import { EASE } from "@/lib/motion";

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, setModule, openDetail } = useApp();
  const { sound, set } = useSettings();
  const play = useSound();

  // Global hotkeys: Ctrl/Cmd+K and ~ toggle; Esc always closes. Bound once
  // and driven by functional updaters so there is no stale-state closure.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "~" && !typing)) {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setPaletteOpen]);

  const run = (fn: () => void) => {
    play("select");
    fn();
    setPaletteOpen(false);
  };

  return (
    <Dialog.Root open={paletteOpen} onOpenChange={setPaletteOpen}>
      {/* No AnimatePresence/forceMount: Radix mounts by `open` and unmounts
          instantly on close. We animate enter only — reliable and leak-free. */}
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            className="fixed inset-0 z-[200] bg-bg/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
          />
        </Dialog.Overlay>
        <Dialog.Content asChild aria-describedby={undefined}>
          <motion.div
            className="fixed left-1/2 top-[18%] z-[201] w-[min(92vw,620px)] -translate-x-1/2"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.28, ease: EASE.outExpo }}
          >
                <Dialog.Title className="sr-only">Command palette</Dialog.Title>
                <Command
                  className="panel-surface overflow-hidden"
                  loop
                >
                  <div className="flex items-center gap-3 border-b border-line px-4">
                    <Search className="h-4 w-4 text-muted" />
                    <Command.Input
                      autoFocus
                      placeholder="Search modules, projects, actions…"
                      className="h-12 flex-1 bg-transparent text-sm text-primary placeholder:text-muted focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-cyan/60"
                    />
                    <kbd className="font-mono text-[10px] text-muted">ESC</kbd>
                  </div>
                  <Command.List className="max-h-[52vh] overflow-y-auto p-2">
                    <Command.Empty className="px-3 py-6 text-center text-sm text-muted">
                      No results.
                    </Command.Empty>

                    <Command.Group heading="Navigate" className="cmd-group">
                      {MODULES.map((m) => (
                        <Command.Item
                          key={m.id}
                          value={`go ${m.label} ${m.id}`}
                          onSelect={() => run(() => setModule(m.id))}
                          className="cmd-item"
                        >
                          <m.icon className="h-4 w-4 text-secondary" />
                          <span>{m.label}</span>
                          <span className="ml-auto font-mono text-[10px] text-muted">
                            {m.index}
                          </span>
                        </Command.Item>
                      ))}
                    </Command.Group>

                    <Command.Group heading="Projects" className="cmd-group">
                      {PROJECTS.map((p) => (
                        <Command.Item
                          key={p.slug}
                          value={`project ${p.title} ${p.stack.join(" ")}`}
                          onSelect={() =>
                            run(() => {
                              setModule("archive");
                              openDetail("project", p.slug);
                            })
                          }
                          className="cmd-item"
                        >
                          <Zap className="h-4 w-4 text-gold" />
                          <span>{p.title}</span>
                          <span className="ml-auto font-mono text-[10px] text-muted">
                            {p.year}
                          </span>
                        </Command.Item>
                      ))}
                    </Command.Group>

                    <Command.Group heading="Channels" className="cmd-group">
                      {CHANNELS.map((c) => (
                        <Command.Item
                          key={c.label}
                          value={`open ${c.label}`}
                          onSelect={() =>
                            run(() => window.open(c.href, "_blank", "noopener"))
                          }
                          className="cmd-item"
                        >
                          <c.icon className="h-4 w-4 text-secondary" />
                          <span>{c.label}</span>
                          <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted" />
                        </Command.Item>
                      ))}
                    </Command.Group>

                    <Command.Group heading="Settings" className="cmd-group">
                      <Command.Item
                        value="toggle sound"
                        onSelect={() => run(() => set("sound", !sound))}
                        className="cmd-item"
                      >
                        {sound ? (
                          <Volume2 className="h-4 w-4 text-secondary" />
                        ) : (
                          <VolumeX className="h-4 w-4 text-secondary" />
                        )}
                        <span>{sound ? "Mute interface sounds" : "Enable interface sounds"}</span>
                      </Command.Item>
                    </Command.Group>
                  </Command.List>
                </Command>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
