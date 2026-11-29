// Monograph: the name set huge, then a typographic index of work. No pictures.
import { esc, email, presetFooter } from "../lib.mjs";

export default {
  id: "monograph",
  name: "Monograph",
  description: "A typographic one-pager: the name set huge, a numbered index of projects and a plain experience table.",
  tags: ["typographic", "single-page"],
  render: (p) => `
<header class="mast">
  <p class="mono muted">${esc(p.role)} · ${esc(p.location)}</p>
  <h1>${esc(p.name)}</h1>
  <p class="lede">${esc(p.tagline)}</p>
</header>
<main>
  <section aria-labelledby="work-h">
    <h2 id="work-h" class="label">Selected work</h2>
    <ol class="index">
      ${p.projects.map((x, i) => `<li><a href="#">
        <span class="n mono">${String(i + 1).padStart(2, "0")}</span>
        <span class="t"><strong>${esc(x.name)}</strong><span class="muted">${esc(x.summary)}</span></span>
        <span class="m mono">${esc(x.metric)}</span>
      </a></li>`).join("")}
    </ol>
  </section>
  <section class="two" aria-labelledby="about-h">
    <h2 id="about-h" class="label">About</h2>
    <div>
      <p class="bio">${esc(p.bio)}</p>
      <p class="muted now">Now: ${esc(p.now)}</p>
    </div>
  </section>
  <section class="two" aria-labelledby="xp-h">
    <h2 id="xp-h" class="label">Experience</h2>
    <dl class="xp">${p.experience.map((e) => `<dt class="mono muted">${esc(e.period)}</dt><dd><strong>${esc(e.role)}</strong>, ${esc(e.org)}<br /><span class="muted">${esc(e.note)}</span></dd>`).join("")}</dl>
  </section>
  <section class="two" aria-labelledby="skills-h">
    <h2 id="skills-h" class="label">Tools</h2>
    <p class="skills">${p.skills.map(esc).join(" · ")}</p>
  </section>
</main>
<footer>
  <a class="big" href="mailto:${email(p)}">${email(p)}</a>
  ${presetFooter(p)}
</footer>`,
  css: `
body { max-width: 1120px; margin: 0 auto; padding: clamp(24px, 5vw, 64px); }
.mast { padding: 8vh 0 6vh; border-bottom: 1px solid var(--line); }
.mast h1 { font-size: clamp(3rem, 11vw, 8.5rem); letter-spacing: -0.045em; line-height: 0.9; margin: 16px 0 24px; }
.lede { font-size: clamp(1.15rem, 2.2vw, 1.5rem); max-width: 34ch; }
.label { font: 500 13px/1 var(--font-mono); text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); padding-top: 6px; }
section { padding: 56px 0; border-bottom: 1px solid var(--line); }
.two { display: grid; grid-template-columns: 220px 1fr; gap: 32px; }
.index { list-style: none; padding: 0; margin: 24px 0 0; counter-reset: n; }
.index a { display: grid; grid-template-columns: 56px 1fr auto; gap: 24px; align-items: baseline; padding: 22px 0; border-top: 1px solid var(--line); text-decoration: none; transition: padding 220ms var(--ease), color 160ms var(--ease); }
.index li:last-child a { border-bottom: 1px solid var(--line); }
.index a:hover { padding-left: 12px; }
.index strong { display: block; font: 600 clamp(1.3rem, 2.6vw, 1.9rem)/1.2 var(--font-display); letter-spacing: -0.02em; }
.index .t span { display: block; margin-top: 4px; max-width: 58ch; }
.index .m { color: var(--accent); white-space: nowrap; }
.bio { font-size: 1.25rem; max-width: 40ch; }
.now { margin-top: 16px; }
.xp { display: grid; grid-template-columns: 140px 1fr; gap: 16px 24px; margin: 0; }
.xp dd { margin: 0; }
.skills { font-size: 1.1rem; }
footer { padding: 72px 0 24px; display: grid; gap: 40px; }
.big { font: 600 clamp(1.6rem, 5vw, 3.6rem)/1 var(--font-display); letter-spacing: -0.03em; text-decoration-thickness: 2px; }
@media (max-width: 720px) {
  .two { grid-template-columns: 1fr; gap: 16px; }
  .index a { grid-template-columns: 36px 1fr; }
  .index .m { grid-column: 2; }
  .xp { grid-template-columns: 1fr; gap: 4px; }
  .xp dd { margin-bottom: 12px; }
}`,
};
