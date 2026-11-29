// Shared building blocks for preset layouts.

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const firstName = (name) => name.split(/\s+/)[0];

export const email = (p) => `${p.id}@example.com`;

/** Tokens and fonts as CSS variables, plus a small accessible base. */
export function baseCss(st) {
  const t = st.tokens;
  return `/* Preset style: ${st.name}. Change these variables to restyle the whole page. */
:root {
  --bg: ${t.bg};
  --surface: ${t.surface};
  --ink: ${t.ink};
  --muted: ${t.muted};
  --line: ${t.line};
  --accent: ${t.accent};
  --on-accent: ${t.onAccent};
  --radius: ${st.radius};
  --font-display: "${st.fonts.display}", system-ui, sans-serif;
  --font-text: "${st.fonts.text}", system-ui, sans-serif;
  --font-mono: "${st.fonts.mono}", ui-monospace, monospace;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  color-scheme: ${st.mode};
}
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.6 var(--font-text); }
h1, h2, h3 { font-family: var(--font-display); line-height: 1.1; margin: 0; text-wrap: balance; }
p { margin: 0; text-wrap: pretty; }
a { color: inherit; text-underline-offset: 0.2em; transition: color 160ms var(--ease); }
a:hover { color: var(--accent); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
::selection { background: var(--accent); color: var(--on-accent); }
img, svg { max-width: 100%; display: block; }
ul { margin: 0; padding: 0; list-style: none; }
.mono { font-family: var(--font-mono); }
.muted { color: var(--muted); }
.preset-note { font: 12px/1.5 var(--font-mono); color: var(--muted); }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
`;
}

/** A full HTML document. */
export function page({ p, st, layout, body, js = false }) {
  return `<!doctype html>
<!--
  ${layout.name} layout · ${st.name} style · a preset from The Folio Club.
  Everything about "${p.name}" is sample content: replace it with your own.
-->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(p.name)} — ${esc(p.role)}</title>
<meta name="description" content="${esc(p.tagline)}" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?${st.google}&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="./style.css" />
</head>
<body class="l-${layout.id}">
${body.trim()}
${js ? '<script src="./script.js"></script>' : ""}
</body>
</html>
`;
}

export const presetFooter = (p) =>
  `<p class="preset-note">Preset from The Folio Club · ${esc(p.name)} is sample content · replace it with yours</p>`;

/** A small deterministic generative mark for a project card (no images needed). */
export function projectArt(seed, variant = 0) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const kind = (h + variant) % 4;
  const n = 6 + (h % 5);
  let shapes = "";
  if (kind === 0) {
    for (let i = 0; i < n; i++) shapes += `<rect x="${i * (120 / n)}" y="0" width="${60 / n}" height="80" fill="currentColor" opacity="${0.25 + (i % 3) * 0.25}"/>`;
  } else if (kind === 1) {
    for (let i = 1; i <= n; i++) shapes += `<circle cx="60" cy="40" r="${i * (38 / n)}" fill="none" stroke="currentColor" stroke-width="1.5" opacity="${1 - i / (n + 2)}"/>`;
  } else if (kind === 2) {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) shapes += `<circle cx="${10 + x * 20}" cy="${10 + y * 20}" r="${2 + ((h >> (x + y)) % 4)}" fill="currentColor"/>`;
  } else {
    let d = "M0 60";
    for (let i = 1; i <= n; i++) d += ` L${i * (120 / n)} ${20 + ((h >> i) % 45)}`;
    shapes += `<path d="${d} L120 80 L0 80 Z" fill="currentColor" opacity="0.35"/><path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/>`;
  }
  return `<svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${shapes}</svg>`;
}
