// Bento: everything on one screen of tiles: intro, now, stats, projects, contact.
import { esc, email, initials, presetFooter, projectArt } from "../lib.mjs";

export default {
  id: "bento",
  name: "Bento",
  description: "A tile-grid home page: intro, current focus, stack, four project tiles with generated art and a contact tile.",
  tags: ["bento", "grid", "cards"],
  render: (p) => `
<main class="grid">
  <section class="tile intro">
    <span class="avatar" aria-hidden="true">${initials(p.name)}</span>
    <h1>${esc(p.name)}</h1>
    <p class="role">${esc(p.role)} in ${esc(p.location)}</p>
    <p class="lede">${esc(p.tagline)}</p>
  </section>
  <section class="tile now"><h2 class="k">Now</h2><p>${esc(p.now)}</p></section>
  <section class="tile stack"><h2 class="k">Stack</h2><ul class="chips">${p.skills.slice(0, 6).map((s) => `<li>${esc(s)}</li>`).join("")}</ul></section>
  ${p.projects.map((x, i) => `<a class="tile proj p${i}" href="#">
    <span class="art">${projectArt(x.name, i)}</span>
    <span class="meta"><span class="k">${x.year}</span><strong>${esc(x.name)}</strong><span class="sum">${esc(x.summary)}</span></span>
    <span class="metric mono">${esc(x.metric)}</span>
  </a>`).join("")}
  <section class="tile about"><h2 class="k">About</h2><p>${esc(p.bio)}</p></section>
  <a class="tile contact" href="mailto:${email(p)}"><span class="k">Say hello</span><strong>${email(p)}</strong><span class="arrow" aria-hidden="true">→</span></a>
</main>
<footer>${presetFooter(p)}</footer>`,
  css: `
body { padding: clamp(12px, 3vw, 32px); }
.grid { max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.tile { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 24px; text-decoration: none; color: inherit; position: relative; overflow: hidden; }
a.tile { transition: transform 200ms var(--ease), border-color 200ms var(--ease); }
a.tile:hover { transform: translateY(-2px); border-color: var(--accent); color: inherit; }
.k { font: 500 12px/1 var(--font-mono); text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); margin-bottom: 12px; display: block; }
.intro { grid-column: span 2; grid-row: span 2; display: flex; flex-direction: column; justify-content: flex-end; min-height: 380px; }
.avatar { position: absolute; top: 24px; left: 24px; width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; background: var(--accent); color: var(--on-accent); font: 700 18px var(--font-display); }
.intro h1 { font-size: clamp(2.4rem, 5vw, 4rem); letter-spacing: -0.035em; }
.role { color: var(--muted); margin-top: 8px; }
.lede { font-size: 1.2rem; margin-top: 20px; max-width: 30ch; }
.now { grid-column: span 2; }
.now p { font-size: 1.15rem; }
.stack { grid-column: span 2; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chips li { border: 1px solid var(--line); border-radius: 999px; padding: 4px 12px; font-size: 14px; background: var(--bg); }
.proj { display: grid; grid-template-rows: 120px auto; gap: 16px; }
.p0, .p3 { grid-column: span 2; }
.art { color: var(--accent); border-radius: calc(var(--radius) * 0.6); overflow: hidden; background: var(--bg); display: block; }
.art svg { width: 100%; height: 120px; }
.meta strong { display: block; font: 600 1.25rem/1.2 var(--font-display); }
.sum { display: block; color: var(--muted); font-size: 15px; margin-top: 6px; }
.metric { position: absolute; top: 20px; right: 20px; background: var(--bg); border: 1px solid var(--line); border-radius: 999px; padding: 2px 10px; font-size: 12px; }
.about { grid-column: span 2; }
.contact { grid-column: span 2; background: var(--accent); color: var(--on-accent); border-color: var(--accent); }
.contact .k { color: inherit; opacity: 0.8; }
.contact strong { font: 600 clamp(1.3rem, 3vw, 2rem)/1.1 var(--font-display); word-break: break-all; }
.contact .arrow { position: absolute; right: 24px; bottom: 20px; font-size: 32px; transition: transform 200ms var(--ease); }
.contact:hover .arrow { transform: translateX(4px); }
footer { max-width: 1240px; margin: 24px auto 0; }
@media (max-width: 900px) { .grid { grid-template-columns: repeat(2, 1fr); } .p0, .p3, .now, .stack, .about, .contact { grid-column: span 2; } }
@media (max-width: 560px) { .grid { grid-template-columns: 1fr; } .tile { grid-column: auto !important; } .intro { min-height: 320px; } }`,
};
