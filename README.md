# ZELIOK Website (`@zeliok.ai`)

Official website for **ZELIOK** — *Zero-to-One Ecosystem for Logic, Intelligence & Operational Knowledge*, built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4** (configured for static export).

---

## Versions & Backup Policy

### Current Version: `v2.0 — Social Profile & Interactive Showcase`
- **Design Reference**: [`newdesign.html`](./newdesign.html)
- **Visual System**: Instagram-inspired profile & interactive showcase layout with **Dual Theme** support (Dark `#0B0F14` default + Light `#FFFFFF` mode), `#0095F6` action accents, and `Inter` + `JetBrains Mono` typography.
- **Key Features**:
  - Left vertical navigation sidebar (desktop) + sticky top header & bottom bar (mobile)
  - Profile header with official ZELIOK branding, clickable status note bubble, stats, and quick actions
  - Interactive Story Highlights carousel & native `<dialog>` story viewer
  - Tabbed showcase: **Services (3×3 Interactive Grid)**, **Solutions & Zelioverse**, and **Saved Blueprints**
  - Instagram-style split-view service detail modal with like, bookmark, share link, deliverables, and tech stack
  - Dedicated subpages for `/services`, `/solutions`, `/products` (`zelioforms`, `zeliosite`, `zeliocms`, `zeliocard`), `/agents`, `/automation`, `/software`, `/about`, `/insights`, and `/contact`

---

### Previous Version (Backed Up): `v1.0 — Obsidian & Orange Dark Ember`
The original Apple Store-inspired dark website (**`v1.0 — Obsidian & Orange Dark Ember`**, featuring the `#070709` obsidian canvas and `#FF7A00` ember gradient aesthetic) has been fully preserved so nothing is lost:

1. **Filesystem Snapshot**: [`backup/v1-obsidian-ember/`](./backup/v1-obsidian-ember/)
   - Contains the complete unmodified `src/`, `public/`, `scripts/`, `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, and original `README.md`.
2. **Git Branch**: `backup/v1-obsidian-ember` (at commit `58a9320`)
3. **Git Tag**: `v1.0-obsidian-ember`

#### How to View or Restore `v1.0 — Obsidian & Orange Dark Ember`
- **From Git**:
  ```bash
  git checkout v1.0-obsidian-ember
  # or
  git checkout backup/v1-obsidian-ember
  ```
- **From the Backup Directory**:
  ```bash
  cd backup/v1-obsidian-ember
  npm install
  npm run dev
  ```

---

## Getting Started (Current `v2.0`)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts
- `npm run dev` — Compiles Tailwind CSS (`scripts/build-css.js`) and starts the Next.js development server
- `npm run build` — Generates CSS and builds the static export (`out/`)
- `npm run build:css` — Regenerates `src/app/globals.css` from `src/**/*.{ts,tsx}`
- `npm run lint` — Runs ESLint across the active codebase (ignoring `backup/`)

---

## Google Sheets Enquiry Integration

Both the **Messages** chat window (`src/components/ConsultationModal.tsx`) and the **Contact** page (`src/app/contact/page.tsx`) submit enquiries via `src/lib/enquiries.ts` to a Google Apps Script Web App URL configured in `.env`.

### Setup Steps
1. Open your target Google Sheet → **Extensions → Apps Script**.
2. Paste the contents of [`scripts/google-apps-script.js`](./scripts/google-apps-script.js) into `Code.gs` and save.
3. Click **Deploy → New deployment → Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Copy the generated `/exec` Web App URL into `.env` (already ignored by `.gitignore`):
   ```env
   NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
5. Restart `npm run dev` (or re-run `npm run build` for static export) so Next.js bundles the updated environment variable.

---

## Project Structure
- `src/app/` — Next.js App Router pages (`/`, `/services`, `/solutions`, `/products`, `/agents`, `/automation`, `/software`, `/about`, `/insights`, `/contact`)
- `src/components/` — Sidebar & mobile navigation (`Navbar.tsx`), `Footer.tsx`, native `<dialog>` modals (`ServiceModal.tsx`, `StoryModal.tsx`, `ConsultationModal.tsx`, `SolutionFinderDrawer.tsx`), and icons (`icons.tsx`)
- `src/context/` — `ThemeContext.tsx` (System/Dark/Light mode persistence) & `ModalContext.tsx` (Modals, likes, bookmarks, and toast notifications)
- `src/lib/enquiries.ts` — Shared client helper posting enquiries to Google Sheets
- `src/data/website-data.ts` — Canonical ZELIOK services, Zelioverse products, story highlights, turnkey offerings, and insights data
- `scripts/google-apps-script.js` — Google Apps Script receiver (`doPost`) for appending enquiries into Google Sheets
- `public/` — Official ZELIOK logos (`zeliok-logo.png`, `favicon.png`) and product/hero imagery
- `Project_Asset/` — Canonical ZELIOK brand identity kit (`logos/`, `images/`, `tokens.css`, `BRAND_IDENTITY.md`)
- `backup/v1-obsidian-ember/` — Complete backup of **`v1.0 — Obsidian & Orange Dark Ember`**
