# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, roughly equally weighted:

1. **Recruiters / hiring managers** reviewing Shubham Kumar for software
   engineering internships. Job: judge fit in under a minute — see real
   projects, download the résumé, find a contact channel.
2. **Fellow developers / community** (peers, Hack Club, open source).
   Job: see what he has actually built, read how he thinks, reach him.

## Product Purpose

Personal portfolio for Shubham Kumar ("iBlaze"), 3rd-year Computer Science
student at VIT Chennai. It presents his engineering work, skills, and writing.
Success = internship interviews (recruiters act) and peer credibility
(developers respect the craft). The previous version failed because it read
as AI-generated/gimmicky; this redesign must feel authored.

## Positioning

A portfolio with genuine game-menu energy (iBlaze brand + game-style module
naming) that documents real, verified systems-level projects in Go and Rust.
A generic portfolio could not truthfully copy the combination: the game-world
framing plus three fully-real repositories behind every claim.

## Operating Context

- Deployed on Vercel (repo has `vercel.json`).
- Content lives in typed TypeScript data files (`src/content/*.ts`), not a CMS.
- `public/resume.pdf` is the résumé of record (updated 2026-12-10).
- Stack: Next.js 16 App Router, TypeScript, Tailwind CSS v4, Framer Motion,
  Radix, cmdk — existing codebase, no new dependencies.

## Capabilities and Constraints

- Five modules: Profile, Arsenal (skills), Projects, Journal, Transmission
  (contact) — module registry in `src/content/modules.ts`.
- Content mirrors the résumé exactly for projects: HTTP Server in Go, Shell in
  Rust, Pokédex Simulator (repos verified on GitHub under iBlazeX). Older
  projects (FitForm, picoEtcher, ROS2, AWS DB) are dropped per user decision.
- Canonical email: `shubham@iblazex.com`.
- Achievements (Boot.dev 575 exercises, top 7%; LeetCode 150+) and Boot.dev
  certifications exist in the résumé and should be presented.
- The résumé PDF must be downloadable from the site.
- Accessibility floor: keyboard-navigable, reduced-motion support, contrast.

## Brand Commitments

- Name: **iBlaze** — stays.
- Game-style module naming (Archive, Arsenal, Transmission, etc.) — stays.
- The Persona-inspired crimson/ink visual language is NOT binding; the
  redesign replaces the visual world while keeping the game-energy structure.

## Evidence on Hand

- `public/resume.pdf` — authoritative current résumé (2026-12-10).
- GitHub repos, all verified live under https://github.com/iBlazeX:
  `http-server-go`, `shell-in-rust`, `poke-sim`, `FitForm`, `portfolio`.
- No photos, no testimonials, no press, no logos. Do not fabricate any.

## Product Principles

1. **Thirty-second recruiter path** — projects and the résumé downloadable
   within seconds of landing; never more than one interaction deep.
2. **Authored, not generated** — no template tells; every surface reads as
   designed by a person with a point of view.
3. **Every claim is backed** — a project on the site means a real repo; no
   invented metrics, testimonials, or capability claims.
4. **Game energy, professional execution** — the iBlaze game-world frame is
   the personality; the craft underneath is quiet, fast, and precise.
