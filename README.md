# FitForAll — Free Offline-First Workout Tracker & Program Builder

**Log lifts, build routines, track progress. No paywalls. No ads. Forever.**

FitForAll is a responsive Progressive Web App (PWA) built with **React 18 + TypeScript + Tailwind CSS + Vite**, featuring an **IndexedDB offline-first store** and optional **Supabase (PostgreSQL + Auth + RLS)** cloud sync.

## Features Included

- **Landing / Hero** — Guest-first entry (`Start Logging (Guest)`), trust badges, isometric gym illustration
- **Onboarding Wizard** — 3-step goal, equipment, and completion flow persisted locally
- **Dashboard / Home** — Streak/active-days chip, 7-day volume, Today's Routine CTA, recent activity, recommended programs
- **Live Workout Logger** — High-contrast gym-ready touch steppers (`Weight`, `Reps`, `RPE`), live rest timer, full-width emerald `Finish Set` button logging immediately to IndexedDB
- **Exercise Library & Detail** — Search, muscle/equipment/difficulty filter chips, YouTube privacy-enhanced form embeds, Front/Back SVG anatomical muscle maps, coaching cues & common mistakes
- **Program Builder** — Two-pane Mon–Sun weekly planner with superset toggle, Public/Private visibility, and local persistence
- **Progress Dashboard** — Live KPIs, interactive 90-day SVG trend chart (`Volume` / `Max Weight` / `Reps`), and real **JSON / CSV export**
- **Squads & Community** — Join/leave clubs, challenge progress bars, chronological member feed
- **Profile & Settings** — Editable display name, **Dark / Light / System** theme toggle, workout reminder time picker, JSON/CSV backup, and safe local data reset

## Quick Start

```bash
npm install
npm run dev
```

Build for production (outputs `dist/` ready for Vercel or Netlify):

```bash
npm run build
npm run preview
```

## Optional Supabase Backend Setup

FitForAll works **100% offline in Guest Mode** with zero configuration. To enable cloud sync:

1. Create a free Supabase project.
2. Run [supabase/migrations/001_initial_schema.sql](supabase/migrations/001_initial_schema.sql) in the SQL Editor.
3. Run [supabase/seed.sql](supabase/seed.sql) to populate starter exercises and squads.
4. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

## Visual Design System & Architecture Library

- Interactive showcase: [design-system/index.html](design-system/index.html)
- Tokens & spec: [design-tokens.json](design-tokens.json) · [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)
- Diagrams: [architecture-diagram.svg](assets/svg/architecture-diagram.svg) · [database-erd.svg](assets/svg/database-erd.svg) · [api-sequence-diagram.svg](assets/svg/api-sequence-diagram.svg)

---

Created by [Braincord Solutions](https://braincordsolutions.netlify.app/)
