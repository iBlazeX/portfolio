# BLAZEE — Digital Archive

A premium, **game-menu-style** portfolio. Not a scrolling site — a theatrical,
navigable interface you drive like a game main menu. Built with Next.js 16
(App Router), TypeScript (strict), Tailwind CSS v4, Framer Motion, Radix, and cmdk.

Design language: the kinetic composition and dramatic selection of _Persona 5 Royal_,
the cool cyan editorial calm of _Persona 3 Reload_, and the glowing, layered geometry
of _Prince of Persia: The Lost Crown_ — rebuilt into something original. The shell is a
game HUD: an oversized skewed main menu, corner brackets, a button-prompt legend, and a
signature diagonal **slash-wipe** between sections.

## Run

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
```

## Architecture

The codebase is layered **primitives → systems → modules**, so everything composes
from a small set of reusable parts and nothing is styled ad hoc.

```
src/
  app/
    globals.css        Design tokens (the single source of truth) + utilities
    layout.tsx         Fonts (via <link>) + metadata
    page.tsx           Renders <Root/>
  lib/
    motion.ts          Motion tokens + reusable Framer variants
    settings.tsx       SettingsProvider — motion / sound / accent / scanlines (persisted)
    app-state.tsx      AppProvider — boot phase, active module, detail overlays, palette
    use-sound.ts       Synthesized UI sound cues (no assets)
    accent.ts          Accent-key → CSS variable helpers
    utils.ts           cn()
  content/             ← EDIT THESE to make it yours (typed data, no markup)
    modules.ts         The 7-module navigation registry
    profile.ts  projects.ts  systems.ts  timeline.ts  journal.ts  links.ts
    types.ts
  components/
    ui/                Primitives: Panel, Button, Tag/StatusPill, Kbd, Field, SectionTitle
    systems/           LivingBackground, CustomCursor, CommandPalette, BootEntry, SlashTransition
    shell/             GameMenu, HudHeader, HudFooter, HudFrame, ModuleStage, AppShell
    modules/           One component per module + ModuleFrame + shared cards
    root.tsx           Providers + global systems + boot/app phase switch
```

### Design tokens

All color, typography, radii, glow, and motion values live in the `@theme` block of
`src/app/globals.css`. Components reference them (`text-cyan`, `panel-surface`,
`--dur-base`, …) — never hardcoded hex or timings. Change a token once and it
propagates everywhere.

### Content is data

Every module renders from a typed object in `src/content/`. To make this portfolio
yours, edit those files — you never touch a component. Start with `profile.ts`,
`projects.ts`, `timeline.ts`, `journal.ts`, and `links.ts`.

## Interaction

- **Enter** — begin from the boot/entry screen.
- **1–7** — jump between modules.
- **⌘K / Ctrl+K / ~** — command palette (search modules, projects, channels, settings).
- **Esc** — close any overlay or the palette.
- **Configuration** — motion intensity, accent (re-skins the whole UI live), interface
  sounds, scanlines. Honors your OS `prefers-reduced-motion` and persists to
  `localStorage`.

## Notes on resilience

- **Fonts** load via a stylesheet `<link>` (Space Grotesk / Inter / JetBrains Mono)
  rather than `next/font/google`, so the build never fails when the build host can't
  reach Google Fonts, and the UI degrades to a clean system-font fallback offline.
- **Module switching** mounts only the active module (keyed, enter-only animation) so
  transitions are instant and leak-free and never depend on an exit animation
  completing.
