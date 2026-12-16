<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project Brand Identity & Asset Sync Rule

`./Project_Asset/` is the canonical brand identity kit for ZELIOK (used as the design reference to build other ZELIOK / Zelioverse applications).

Whenever you make any change to the website's **look and feel, UI/UX, color combinations, gradients, typography, layout patterns, logos, or image assets**:
1. Copy any new or modified logo, icon, or image assets from `public/` or `src/app/` into `./Project_Asset/logos/` or `./Project_Asset/images/`.
2. Update `./Project_Asset/tokens.css` if CSS variables, colors, gradients, glows, radii, or animations changed.
3. Update `./Project_Asset/BRAND_IDENTITY.md` with the updated design details and append a dated row to **Section 9 (UI/UX & Brand Changelog)**.
