// Resume: a printable CV sheet on the page, with a print button.
import { esc, email, presetFooter } from "../lib.mjs";

export default {
  id: "resume",
  name: "Resume",
  description: "A printable CV: an A4-proportioned sheet with a sidebar, clean print styles and a print-to-PDF button.",
  tags: ["resume", "printable"],
  js: `document.getElementById("print").addEventListener("click", () => window.print());`,
  render: (p) => `
<div class="toolbar"><button id="print" class="btn" type="button">Print or save as PDF</button></div>
<main class="sheet">
  <aside class="side">
    <h1>${esc(p.name)}</h1>
    <p class="role">${esc(p.role)}</p>
    <dl class="facts">
      <dt>Email</dt><dd><a href="mailto:${email(p)}">${email(p)}</a></dd>
      <dt>Based in</dt><dd>${esc(p.location)}</dd>
      <dt>Education</dt><dd>${esc(p.education)}</dd>
    </dl>
    <h2>Skills</h2>
    <ul class="skills">${p.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
  </aside>
  <div class="body">
    <section><h2>Profile</h2><p>${esc(p.bio)}</p></section>
    <section><h2>Experience</h2>
      ${p.experience.map((e) => `<article class="entry"><header><h3>${esc(e.role)}</h3><p class="when">${esc(e.period)}</p></header><p class="org">${esc(e.org)}</p><p>${esc(e.note)}</p></article>`).join("")}
    </section>
    <section><h2>Selected projects</h2>
      ${p.projects.map((x) => `<article class="entry"><header><h3>${esc(x.name)}</h3><p class="when">${x.year}</p></header><p>${esc(x.summary)} <strong>${esc(x.metric)}</strong></p></article>`).join("")}
    </section>
  </div>
</main>
<footer class="foot">${presetFooter(p)}</footer>`,
  css: `
body { background: var(--surface); padding: clamp(12px, 4vw, 48px) 12px; }
.toolbar { max-width: 880px; margin: 0 auto 16px; display: flex; justify-content: flex-end; }
.btn { font: 600 14px var(--font-text); background: var(--accent); color: var(--on-accent); border: 0; border-radius: var(--radius); padding: 10px 16px; cursor: pointer; transition: transform 140ms var(--ease), filter 140ms var(--ease); }
.btn:hover { filter: brightness(1.08); }
.btn:active { transform: scale(0.97); }
.sheet { max-width: 880px; margin: 0 auto; background: var(--bg); display: grid; grid-template-columns: 260px 1fr; box-shadow: 0 30px 60px -40px rgba(0,0,0,0.45); border: 1px solid var(--line); }
.side { background: var(--surface); padding: 40px 28px; border-right: 1px solid var(--line); }
.side h1 { font-size: 2rem; letter-spacing: -0.02em; }
.role { color: var(--accent); font-weight: 600; margin: 8px 0 28px; }
.facts { margin: 0 0 28px; font-size: 14px; }
.facts dt { font: 500 11px var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; color: var(--muted); margin-top: 12px; }
.facts dd { margin: 2px 0 0; word-break: break-word; }
h2 { font: 600 12px var(--font-mono); text-transform: uppercase; letter-spacing: 0.12em; color: var(--accent); margin: 0 0 12px; padding-bottom: 6px; border-bottom: 1px solid var(--line); }
.skills li { font-size: 14px; padding: 3px 0; }
.body { padding: 40px 36px; display: grid; gap: 28px; }
.entry { margin-bottom: 16px; }
.entry header { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; }
.entry h3 { font: 600 1.05rem/1.3 var(--font-text); }
.when { font: 13px var(--font-mono); color: var(--muted); white-space: nowrap; }
.org { color: var(--muted); font-size: 14px; }
.foot { max-width: 880px; margin: 16px auto 0; }
@media (max-width: 720px) { .sheet { grid-template-columns: 1fr; } .side { border-right: 0; border-bottom: 1px solid var(--line); } }
@media print {
  body { background: #fff; padding: 0; }
  .toolbar, .foot { display: none; }
  .sheet { box-shadow: none; border: 0; max-width: none; }
  a { color: inherit; text-decoration: none; }
}`,
};
