/* eslint-disable @typescript-eslint/no-require-imports */
const { compile } = require("@tailwindcss/node");
const { Scanner } = require("@tailwindcss/oxide");
const fs = require("fs");
const path = require("path");

async function buildCss() {
  const rootDir = path.resolve(__dirname, "..");
  const srcDir = path.join(rootDir, "src");

  console.log("Scanning candidate classes in src/**/*.{ts,tsx}...");
  const scanner = new Scanner({
    sources: [{ base: srcDir, pattern: "**/*.{ts,tsx}", negated: false }],
  });
  const candidates = scanner.scan();
  console.log(`Discovered ${candidates.length} candidate classes.`);

  console.log("Compiling Tailwind CSS with @tailwindcss/node...");
  const compiler = await compile(
    '@import "tailwindcss";\n@custom-variant dark (&:where(.dark, .dark *));',
    {
      base: rootDir,
      onDependency: () => {},
    }
  );

  const compiledTailwind = compiler.build(candidates);

  const customStyles = `
/* ZELIOK v2.0 Dual-Theme Social Profile Design System */
:root {
  color-scheme: light dark;
  --bg-primary: #FFFFFF;
  --bg-elevated: #FAFAFA;
  --bg-surface: #EFEFEF;
  --bg-surface-hover: #E2E4E8;
  --border-color: #DBDBDB;
  --text-primary: #0F1419;
  --text-secondary: #536471;
  --text-muted: #737373;
  --note-bg: #FFFFFF;
  --note-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  --brand-blue: #0095F6;
  --brand-blue-hover: #1877F2;
  --font-sans-stack: var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono-stack: var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, monospace;
}

:root:has(> head > meta[name="color-scheme"][content="dark"]),
html.dark {
  color-scheme: dark;
  --bg-primary: #0B0F14;
  --bg-elevated: #12171E;
  --bg-surface: #1D232C;
  --bg-surface-hover: #28303C;
  --border-color: #242B35;
  --text-primary: #F5F7FA;
  --text-secondary: #A8B1BD;
  --text-muted: #717B88;
  --note-bg: #222933;
  --note-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
}

:root:has(> head > meta[name="color-scheme"][content="light"]),
html.light {
  color-scheme: light;
  --bg-primary: #FFFFFF;
  --bg-elevated: #FAFAFA;
  --bg-surface: #EFEFEF;
  --bg-surface-hover: #E2E4E8;
  --border-color: #DBDBDB;
  --text-primary: #0F1419;
  --text-secondary: #536471;
  --text-muted: #737373;
  --note-bg: #FFFFFF;
  --note-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

@media (prefers-color-scheme: dark) {
  :root:has(> head > meta[name="color-scheme"][content="light dark"]):not(.light) {
    --bg-primary: #0B0F14;
    --bg-elevated: #12171E;
    --bg-surface: #1D232C;
    --bg-surface-hover: #28303C;
    --border-color: #242B35;
    --text-primary: #F5F7FA;
    --text-secondary: #A8B1BD;
    --text-muted: #717B88;
    --note-bg: #222933;
    --note-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
  }
}

html {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-sans-stack);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  accent-color: var(--brand-blue);
}

body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-sans-stack);
  overflow-x: hidden;
  margin: 0;
  transition: background-color 0.2s ease, color 0.2s ease;
}

code, pre, .font-mono {
  font-family: var(--font-mono-stack);
}

.ig-border {
  border-color: var(--border-color);
}

.ig-surface {
  background-color: var(--bg-surface);
}

.ig-surface:hover {
  background-color: var(--bg-surface-hover);
}

.ig-elevated {
  background-color: var(--bg-elevated);
}

.ig-primary {
  background-color: var(--bg-primary);
}

.ig-text-primary {
  color: var(--text-primary);
}

.ig-text-secondary {
  color: var(--text-secondary);
}

.ig-text-muted {
  color: var(--text-muted);
}

/* Logo adaptive filter: white transparent logo -> crisp black in light mode */
html:not(.dark) .zeliok-wordmark-adaptive {
  filter: brightness(0);
}

/* Instagram Gradient Rings */
.story-ring {
  background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
  padding: 2.5px;
}

.story-ring-zeliok {
  background: linear-gradient(135deg, #0095F6 0%, #6366F1 45%, #EC4899 100%);
  padding: 3px;
}

.story-ring-viewed {
  background: var(--border-color);
  padding: 2px;
}

/* Floating Thought Note Bubble */
.note-bubble {
  background-color: var(--note-bg);
  box-shadow: var(--note-shadow);
  border: 1px solid var(--border-color);
}

.note-bubble::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 22px;
  width: 11px;
  height: 11px;
  background-color: var(--note-bg);
  border-right: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
  transform: rotate(45deg);
}

.note-bubble::before {
  content: '';
  position: absolute;
  bottom: -11px;
  left: 18px;
  width: 5px;
  height: 5px;
  border-radius: 9999px;
  background-color: var(--note-bg);
  border: 1px solid var(--border-color);
}

/* Hide scrollbars cleanly */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Subtle grid pattern for service tiles */
.tech-grid-bg {
  background-size: 20px 20px;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
}

/* Native <dialog> top-layer scroll containment (Modern Web Guidance) */
dialog:modal {
  overscroll-behavior: contain;
  margin: auto;
  max-width: calc(100vw - 1.5rem);
  max-height: calc(100dvh - 2rem);
  background: transparent;
  border: none;
  padding: 0;
  color: inherit;
}

dialog::backdrop {
  background-color: rgba(0, 0, 0, 0.78);
  backdrop-filter: blur(6px);
  overflow: hidden;
  overscroll-behavior: contain;
}

@keyframes heartPop {
  0% { transform: scale(1); }
  40% { transform: scale(1.35); }
  70% { transform: scale(0.9); }
  100% { transform: scale(1); }
}

.animate-heart {
  animation: heartPop 0.35s ease-out;
}

@keyframes progressFill {
  from { width: 0%; }
  to { width: 100%; }
}

.story-progress-active {
  animation: progressFill 5s linear forwards;
}

@media (prefers-reduced-motion: reduce) {
  .story-progress-active {
    animation: none;
    width: 100%;
  }
}
`;

  const finalCss = compiledTailwind + "\n" + customStyles;
  const targetFile = path.join(srcDir, "app", "globals.css");
  fs.writeFileSync(targetFile, finalCss, "utf8");
  console.log(`Generated ${targetFile} (${finalCss.length} bytes).`);
}

buildCss().catch((err) => {
  console.error(err);
  process.exit(1);
});
