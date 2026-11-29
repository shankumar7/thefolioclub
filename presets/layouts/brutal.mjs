// Brutal: heavy rules, big blocks, uppercase labels. Loud on purpose.
import { esc, email, presetFooter } from "../lib.mjs";

export default {
  id: "brutal",
  name: "Brutal",
  description: "A neo-brutalist page: thick borders, uppercase labels, oversized blocks and buttons that press down hard.",
  tags: ["brutalist", "bold"],
  render: (p) => `
<header class="top">
  <h1>${esc(p.name)}</h1>
  <p class="role">${esc(p.role)}</p>
</header>
<main>
  <section class="block hero"><p>${esc(p.tagline)}</p><a class="push" href="mailto:${email(p)}">Hire me</a></section>
  <section class="block"><h2>About</h2><p class="big">${esc(p.bio)}</p></section>
  <section class="block"><h2>Projects</h2>
    <div class="list">${p.projects.map((x) => `<a class="item" href="#"><span class="y">${x.year}</span><span class="n">${esc(x.name)}</span><span class="s">${esc(x.summary)}</span><span class="m">${esc(x.metric)}</span></a>`).join("")}</div>
  </section>
  <section class="block split">
    <div><h2>Experience</h2>${p.experience.map((e) => `<p class="xp"><strong>${esc(e.org)}</strong><br />${esc(e.role)} · ${esc(e.period)}</p>`).join("")}</div>
    <div><h2>Skills</h2><ul class="tags">${p.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
  </section>
</main>
<footer class="block foot"><a href="mailto:${email(p)}">${email(p)}</a>${presetFooter(p)}</footer>`,
  css: `
body { padding: clamp(12px, 3vw, 32px); }
.top, .block { max-width: 1200px; margin: 0 auto; border: 3px solid var(--ink); background: var(--surface); }
.top { padding: clamp(20px, 4vw, 40px); display: flex; justify-content: space-between; align-items: end; gap: 16px; flex-wrap: wrap; background: var(--accent); color: var(--on-accent); }
.top h1 { font-size: clamp(2.6rem, 9vw, 7rem); text-transform: uppercase; letter-spacing: -0.03em; line-height: 0.9; }
.role { font: 700 14px var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; }
.block { border-top: 0; padding: clamp(20px, 4vw, 40px); }
.block h2 { font: 800 13px var(--font-mono); text-transform: uppercase; letter-spacing: 0.14em; margin-bottom: 20px; display: inline-block; background: var(--ink); color: var(--bg); padding: 4px 8px; }
.hero { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; }
.hero p { font: 700 clamp(1.5rem, 3.5vw, 2.6rem)/1.15 var(--font-display); max-width: 22ch; }
.push { background: var(--ink); color: var(--bg); text-decoration: none; font: 800 16px var(--font-mono); text-transform: uppercase; padding: 16px 28px; border: 3px solid var(--ink); box-shadow: 6px 6px 0 var(--accent); transition: transform 120ms var(--ease), box-shadow 120ms var(--ease); }
.push:hover { color: var(--bg); transform: translate(-2px, -2px); box-shadow: 8px 8px 0 var(--accent); }
.push:active { transform: translate(6px, 6px); box-shadow: 0 0 0 var(--accent); }
.big { font-size: 1.35rem; max-width: 50ch; }
.list { display: grid; }
.item { display: grid; grid-template-columns: 80px 1fr 2fr auto; gap: 20px; padding: 18px 0; border-top: 3px solid var(--ink); text-decoration: none; align-items: baseline; transition: background 120ms; }
.item:hover { background: var(--accent); color: var(--on-accent); }
.y, .m { font: 700 14px var(--font-mono); }
.n { font: 800 1.4rem var(--font-display); text-transform: uppercase; }
.split { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
.xp { margin-bottom: 14px; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; }
.tags li { border: 3px solid var(--ink); padding: 6px 10px; font: 700 13px var(--font-mono); text-transform: uppercase; background: var(--bg); }
.foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; font: 700 1.1rem var(--font-mono); }
@media (max-width: 760px) { .item { grid-template-columns: 1fr; gap: 4px; } .split { grid-template-columns: 1fr; } }`,
};
