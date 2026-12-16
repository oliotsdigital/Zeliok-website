# ZELIOK Brand Identity & Design System

## 1. Brand Overview
- **Name**: ZELIOK (`@zeliok.ai`)
- **Meaning**: **Z**ero-to-One **E**cosystem for **L**ogic, **I**ntelligence & **O**perational **K**nowledge
- **Positioning**: AI-First Digital Transformation Partner
- **Core Message**: Technology that transforms how businesses operate — custom software, AI-powered automation, enterprise systems, and managed IT.

## 2. Logo Assets (`./logos/`)
- `zeliok-logo.png` / `logo.png` (750×300 RGBA transparent white wordmark — inverted via CSS `brightness(0)` in light mode)
- `favicon.png` (2000×2000 RGBA transparent orange `Z` emblem mark)
- `favicon.ico` (multi-size favicon)
- `logo-original.png` (original logo backup)

## 3. Imagery (`./images/`)
- `agents-hero.jpg` — Autonomous AI Agents showcase visual
- `custom-saas.jpg` — Full-stack Custom Software & SaaS engineering visual
- `zelioverse.jpg` — Zelioverse multi-device product ecosystem visual
- `specialist.jpg` — ZELIOK Solutions Architect / Specialist portrait

## 4. Color System (Dual Theme)
### Dark Mode (Default)
- Primary Background: `#0B0F14`
- Elevated Surface: `#12171E`
- Surface / Card Control: `#1D232C` (Hover `#28303C`)
- Border: `#242B35`
- Text Primary: `#F5F7FA` · Secondary: `#A8B1BD` · Muted: `#717B88`

### Light Mode
- Primary Background: `#FFFFFF`
- Elevated Surface: `#FAFAFA`
- Surface / Card Control: `#EFEFEF` (Hover `#E2E4E8`)
- Border: `#DBDBDB`
- Text Primary: `#0F1419` · Secondary: `#536471` · Muted: `#737373`

### Accents & Gradients
- Primary Action / Verified Accent: `#0095F6` (Hover `#1877F2`)
- ZELIOK Mark Accent: `#FF7A00`
- Story Ring Gradient: `linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)`
- ZELIOK Avatar Ring: `linear-gradient(135deg, #0095F6, #6366F1, #EC4899)`

## 5. Typography
- **UI Sans**: `Inter` (loaded via `next/font/google`)
- **Technical / Metadata Mono**: `JetBrains Mono` (loaded via `next/font/google`)

## 6. Layout Pattern
- Persistent Left Vertical Sidebar (`76px` collapsed / `235px` expanded on desktop) + Mobile sticky top bar & fixed bottom navigation bar.
- Centered `935px` content column with Profile Header, Floating Status Note Bubble, Circular Story Highlights, Accessible Tabbed Content Views (`Services` 3×3 Grid, `Solutions & Zelioverse`, `Saved Blueprints`), and Floating `Messages` CTA pill.
- Native `<dialog>` modals for Split-View Service Inspection, Story Highlights Viewer, Direct Message Scoping, and AI Solution Architect.

## 7. Previous Version Reference
- **`v1.0 — Obsidian & Orange Dark Ember`** (Apple Store-inspired dark `#070709` + `#FF7A00` ember gradient system), preserved in `backup/v1-obsidian-ember/` and Git tag `v1.0-obsidian-ember`.

## 8. Usage Rules
- Always keep `./tokens.css` synchronized with `scripts/build-css.js` when modifying theme variables.
- Ensure `zeliok-logo.png` adapts cleanly to light surfaces using `.zeliok-wordmark-adaptive`.

## 9. UI/UX & Brand Changelog
| Date | Version | Summary of Changes |
| :--- | :--- | :--- |
| 2026-12-16 | v2.0 | Redesigned website to Social Profile & Interactive Showcase layout (`newdesign.html` architecture) with dual Light/Dark themes (`#0B0F14` / `#FFFFFF`), `#0095F6` accent, `Inter` + `JetBrains Mono` typography, left sidebar navigation, story highlights, 3×3 service grid, and native `<dialog>` modals. Synced logos, images, and tokens into `Project_Asset/`. Preserved `v1.0 — Obsidian & Orange Dark Ember` in `backup/v1-obsidian-ember/` and Git tag `v1.0-obsidian-ember`. |
