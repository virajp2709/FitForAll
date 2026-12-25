# FitForAll — Visual Design System & Asset Specification

> **100% Free · No Paywalls · No Ads · Offline-First · Open-Source Friendly**

## 1. Visual Identity & Color System

| Role | Token | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| Deep Navy Canvas | `--bg-canvas` | `#0B0F19` | Primary dark-mode viewport background |
| Surface Card | `--bg-surface` | `#141B2D` | Cards, panels, nav bars, modals |
| Elevated Surface | `--bg-elevated` | `#1A233A` | Hover states, active pills, dropdowns |
| Glass Overlay | `--bg-glass` | `rgba(20, 27, 45, 0.72)` | Sticky headers, bottom bar (`backdrop-filter: blur(16px)`) |
| Primary Accent | `--accent-primary` | `#00D9A5` | Primary CTAs, active nav, streaks, target muscles |
| Secondary Accent | `--accent-secondary` | `#6366F1` | Badges, secondary muscles, squad tags, offline icon |
| Heading Text | `--text-heading` | `#FFFFFF` | Page titles, card headers, key metrics |
| Body Text | `--text-body` | `#CBD5E1` | Descriptions, instructions, list rows |
| Muted Text | `--text-muted` | `#64748B` | Captions, placeholders, timestamps |
| Border | `--border-default` | `#1E293B` | Cards, dividers, inputs |
| Danger | `--color-danger` | `#EF4444` | End Workout outline, Delete Account |

## 2. Typography

- **Display / Headings:** `Sora` (600–700 weight), fallback `Inter`
- **Body / UI:** `Inter` (400–600 weight), base `16px`
- **Numeric Data (weights, reps, RPE, volume, PRs):** `JetBrains Mono` (tabular-nums)

## 3. Shape, Spacing & Gym-Ready Ergonomics

- **Card Border Radius:** `16px`
- **Button / Input Radius:** `12px`
- **Pill / Chip Radius:** `9999px`
- **Minimum Touch Target:** `48px × 48px` (`60px` height for Live Logger primary controls)
- **Glassmorphism:** `backdrop-filter: blur(16px)`, `1px solid rgba(255,255,255,0.08)`

## 4. Complete 16-Step Asset Inventory

| Step | Asset / Screen | Format / Location |
| :---: | :--- | :--- |
| 1 | Logo + App Icon (1:1) | [fitforall-logo.svg](assets/svg/fitforall-logo.svg) · `assets/images/logo-icon.png` |
| 2 | Landing / Hero Page (16:9) | Interactive showcase + `assets/images/hero-isometric.png` |
| 3 | Onboarding Wizard (3 steps) | Interactive showcase + `assets/images/onboarding-equipment.png` |
| 4 | Dashboard / Home (Desktop + Mobile) | Interactive showcase (`index.html#dashboard`) |
| 5 | Live Workout Logger (9:16 Priority) | Interactive showcase (`index.html#logger`) |
| 6 | Exercise Library | Interactive showcase (`index.html#library`) |
| 7 | Exercise Detail + Muscle Map | Interactive showcase + [muscle-map-front.svg](assets/svg/muscle-map-front.svg) |
| 8 | Program Builder (Desktop Two-Pane) | Interactive showcase (`index.html#builder`) |
| 9 | Progress Dashboard | Interactive showcase (`index.html#progress`) |
| 10 | Squads / Community | Interactive showcase (`index.html#squads`) |
| 11 | Profile & Settings | Interactive showcase (`index.html#profile`) |
| 12 | Empty States & Illustrations | `assets/images/empty-first-log.png` · `assets/images/empty-no-programs.png` |
| 13 | PWA Icons & Splash Screen | `assets/pwa/icon-192.png` · `icon-512.png` · `icon-maskable-512.png` · `splash-1170x2532.png` |
| 14 | System Architecture Diagram (16:9) | [architecture-diagram.svg](assets/svg/architecture-diagram.svg) |
| 15 | Database ERD (16:9) | [database-erd.svg](assets/svg/database-erd.svg) |
| 16 | API Flow Sequence Diagram (16:9) | [api-sequence-diagram.svg](assets/svg/api-sequence-diagram.svg) |

## 5. Free-Forever Guardrails (Negative Rules)

Every screen and asset strictly excludes:
- Subscription paywalls, "Pro" badges, premium tiers, pricing tables, upsell modals
- Credit card icons, checkout flows, limited-time offers
- Ads, pop-ups, cookie clutter, bright pink accents
- Tiny low-contrast fonts or cramped touch targets during live logging
