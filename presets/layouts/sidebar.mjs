// Sidebar: a sticky profile column with section navigation that follows the scroll.
import { esc, email, presetFooter } from "../lib.mjs";

export default {
  id: "sidebar",
  name: "Sidebar",
  description: "A two-column layout: a sticky profile with section links that highlight as you scroll, and a long reading column.",
  tags: ["two-column", "sticky-nav"],
  js: `// Highlight the section in view.
const links = document.querySelectorAll(".nav a");
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));`,
  render: (p) => `
<div class="wrap">
  <aside class="side">
    <h1>${esc(p.name)}</h1>
    <p class="role">${esc(p.role)}</p>
    <p class="muted tag">${esc(p.tagline)}</p>
    <nav class="nav" aria-label="Sections">
      <a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
    </nav>
    <p class="mono muted loc">${esc(p.location)}</p>
  </aside>
  <main>
    <section id="about"><h2 class="sr">About</h2><p class="bio">${esc(p.bio)}</p><p class="muted">Currently: ${esc(p.now)}</p></section>
    <section id="experience"><h2 class="sr">Experience</h2>
      ${p.experience.map((e) => `<article class="row"><p class="mono muted when">${esc(e.period)}</p><div><h3>${esc(e.role)} · <span class="org">${esc(e.org)}</span></h3><p class="muted">${esc(e.note)}</p></div></article>`).join("")}
      <p class="edu muted">${esc(p.education)}</p>
    </section>
    <section id="projects"><h2 class="sr">Projects</h2>
      ${p.projects.map((x) => `<a class="row card" href="#"><p class="mono muted when">${x.year}</p><div><h3>${esc(x.name)} <span class="arrow" aria-hidden="true">↗</span></h3><p class="muted">${esc(x.summary)}</p><ul class="chips">${x.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div></a>`).join("")}
    </section>
    <section id="contact"><h2 class="sr">Contact</h2><p class="bio">Open to good problems. <a href="mailto:${email(p)}">${email(p)}</a></p>${presetFooter(p)}</section>
  </main>
</div>`,
  css: `
.wrap { max-width: 1180px; margin: 0 auto; padding: 0 clamp(20px, 5vw, 48px); display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 64px; }
.side { position: sticky; top: 0; height: 100vh; padding: 88px 0; display: flex; flex-direction: column; }
.side h1 { font-size: clamp(2.4rem, 4.5vw, 3.4rem); letter-spacing: -0.03em; }
.role { font-size: 1.25rem; margin-top: 10px; }
.tag { margin-top: 16px; max-width: 30ch; }
.nav { display: grid; gap: 4px; margin-top: 48px; }
.nav a { text-decoration: none; color: var(--muted); padding: 6px 0; font: 500 13px var(--font-mono); text-transform: uppercase; letter-spacing: 0.08em; display: flex; align-items: center; gap: 12px; }
.nav a::before { content: ""; width: 24px; height: 1px; background: currentColor; transition: width 220ms var(--ease); }
.nav a.on, .nav a:hover { color: var(--ink); }
.nav a.on::before, .nav a:hover::before { width: 56px; background: var(--accent); }
.loc { margin-top: auto; }
main { padding: 88px 0; }
section { margin-bottom: 96px; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.bio { font-size: 1.15rem; margin-bottom: 16px; }
.row { display: grid; grid-template-columns: 120px 1fr; gap: 16px; padding: 16px; margin: 0 -16px 8px; border-radius: var(--radius); text-decoration: none; color: inherit; transition: background 200ms var(--ease); }
.row h3 { font: 600 1.1rem/1.3 var(--font-text); }
.org { color: var(--accent); }
a.row:hover { background: var(--surface); color: inherit; }
a.row:hover h3 { color: var(--accent); }
.arrow { display: inline-block; transition: transform 200ms var(--ease); }
a.row:hover .arrow { transform: translate(2px, -2px); }
.when { padding-top: 3px; font-size: 13px; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.chips li { background: var(--surface); color: var(--accent); border-radius: 999px; padding: 2px 10px; font-size: 13px; }
.edu { margin-top: 16px; }
@media (max-width: 860px) {
  .wrap { grid-template-columns: 1fr; gap: 0; }
  .side { position: static; height: auto; padding: 56px 0 24px; }
  .nav { display: none; }
  .loc { margin-top: 16px; }
  main { padding-top: 24px; }
  .row { grid-template-columns: 1fr; gap: 4px; }
}`,
};
