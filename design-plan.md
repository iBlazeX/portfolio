# Portfolio Update — Design Plan

**Date:** 2026-12-10
**Status:** ✅ Delivered — Approach C (full visual redesign) built as "The Accession Register"
**Decisions locked:**
1. Approach **C — full visual redesign** (visual world replaced; product truth kept)
2. Canonical email: `shubham@iblazex.com`
3. Projects mirror the resume exactly — HTTP Server in Go, Shell in Rust, Pokédex Simulator (verified on GitHub: `iBlazeX/http-server-go`, `iBlazeX/poke-sim`)
4. Loadout OS stays "Xerolinux" (user confirmed it is still accurate)

**Impeccable flow for C:** `init` (PRODUCT.md) → new-work-world (concept-seed, directions, decision) → build → detect/verify.

---

## 1. Current state (verified by code review + live screenshots)

The site is a Next.js 16 (App Router) + TypeScript + Tailwind v4 + Framer Motion
"game HUD" portfolio: splash screen → skewed main menu → 5 modules (Profile,
Arsenal, Projects, Journal, Transmission) with corner brackets, cmdk search
(Ctrl K), custom cursor, sound system, and `prefers-reduced-motion` support.

**Verdict: the design is good. It should not be redesigned — it should be
polished and re-fed with current data.** The Persona-inspired HUD is the site's
identity and the strongest thing it has going.

## 2. What's stale (site vs. resume updated 2026-12-10)

| # | Where | On the site today | Current (resume / reality) |
|---|-------|-------------------|----------------------------|
| 1 | `profile.ts` role | "Software Developer" | 3rd-year CS student at VIT Chennai targeting SWE **internships** |
| 2 | `profile.ts` tagline/bio | "robotics" mentioned | Resume dropped robotics → "growing focus on **agentic AI**" |
| 3 | `profile.ts` education | Degree + institution only | CGPA **8.38/10**, relevant coursework (DBMS, OS, Cloud, Networks…) |
| 4 | `profile.ts` currentlyLearning | "Advanced ROS2", … | ROS2 out; resume emphasis: agentic AI, systems |
| 5 | `profile.ts` loadout | OS: "Xerolinux" | Now Windows 11 + WSL (Xerolinux likely stale) |
| 6 | `projects.ts` | Missing | **HTTP Server in Go** (11 REST endpoints, auth) and **Pokédex Simulator** (Go, 8 generations) from resume |
| 7 | `arsenal.ts` toolkit | Databases: "Oracle SQL"; Cloud: AWS only | PostgreSQL, SQLite, Firebase; **Azure + GCP** added; **Agentic AI** as a domain |
| 8 | Achievements | **Not on site at all** | Boot.dev: 575 exercises solved, top 7%; LeetCode 150+ |
| 9 | Certifications | **Not on site at all** | Boot.dev: Go · Docker · SQL · HTTP Servers & Clients · Linux · AI Coding |
| 10 | `links.ts` email | `iblaze.x1z@gmail.com` | Resume says `shubham@iblazex.com` — **needs a decision (see Open questions)** |
| 11 | `public/resume.pdf` | **Not linked anywhere** | Newest asset in the repo, invisible to visitors |

## 3. Design improvement opportunities (targeted polish, not redesign)

1. **Resume button** — download link in the Transmission module + a header CTA.
   Biggest single win: recruiters land and can't get the one file that matters.
2. **Achievements / Certifications block** — new section in the Profile module,
   styled as existing HUD "stat chips" so it looks native, not bolted on.
3. **Metadata & SEO pass** — `layout.tsx` description still says "robotics";
   add `sitemap.ts` + `robots.ts`; single red OG card image (static SVG→PNG).
4. **Mobile spot-check** — the HUD shell is desktop-first; verify ≤ 390px
   layouts of all 5 modules and fix overflow/touch targets found.
5. **Accessibility nits** — custom-cursor `cursor: none` fallback, visible
   focus states on the game menu, aria labels on icon-only rail buttons.

## 4. Approaches

### A — Content refresh only *(smallest)*
Touch only `src/content/*.ts` + metadata. No new UI.
- **Trade-off:** fastest (~30 min of work), but leaves the resume-unlinked
  problem and no achievements section; "make it better" is barely answered.

### B — Content refresh + targeted polish *(recommended)*
Everything in A, plus the five polish items in §3.
- **Trade-off:** ~2–3 hours of work; keeps every existing component and
  interaction; the site looks/feels identical but says the right things and
  finally surfaces the resume + achievements.
- **Why recommended:** fulfils "better + current" with the least new code.

### C — Full visual redesign
New visual language, new components.
- **Trade-off:** days of work; throws away a distinctive, working identity;
  nothing in the request suggests the design is disliked. Dropped.

## 5. Non-goals

- No CMS / MDX pipeline — content stays in plain `.ts` data files.
- No new dependencies (Framer Motion, Radix, cmdk already cover everything).
- No dark/light mode toggle — the site is intentionally dark-only.
- No blog backend — the Journal stays as static placeholder posts.

## 6. Open questions (block content, not design)

1. **Email:** `shubham@iblazex.com` (resume, custom domain) or
   `iblaze.x1z@gmail.com` (current site)? One canonical email everywhere.
2. **Old projects:** keep FitForm, picoEtcher, ROS2 Diagnostics, AWS Cloud DB
   alongside the two resume projects (recommended — they show breadth), or
   mirror the resume exactly (only 3 projects)?
3. **Loadout OS:** is "Xerolinux" still accurate, or is it Windows + WSL now?

## 7. Verification

- `pnpm run lint` and `pnpm run build` clean.
- Manual pass of all 5 modules at 1440px and 390px widths.
- Resume button downloads `resume.pdf`; no dead links in Transmission.
