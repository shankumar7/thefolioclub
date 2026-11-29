// Casefile: big case-study cards, each with generated art and one headline number.
import { esc, email, presetFooter, projectArt } from "../lib.mjs";

export default {
  id: "casefile",
  name: "Casefile",
  description: "Case-study led: a short intro, then a large card per project with generated artwork and one headline number.",
  tags: ["case-studies", "cards"],
  render: (p) => `
<header class="top">
  <a class="mark" href="#">${esc(p.name)}</a>
  <a class="btn" href="mailto:${email(p)}">Contact</a>
</header>
<section class="hero">
  <p class="mono muted">${esc(p.role)}, ${esc(p.location)}</p>
  <h1 class="${p.tagline.length > 45 ? "long" : ""}">${esc(p.tagline)}</h1>
</section>
<main class="cases">
  ${p.projects.map((x, i) => `<article class="case ${i % 2 ? "flip" : ""}">
    <div class="art">${projectArt(x.name, i + 1)}</div>
    <div class="body">
      <p class="mono muted">${x.year} · ${x.stack.map(esc).join(", ")}</p>
      <h2>${esc(x.name)}</h2>
      <p class="sum">${esc(x.summary)}</p>
      <p class="metric">${esc(x.metric)}</p>
      <a class="more" href="#">Read the case study <span aria-hidden="true">→</span></a>
    </div>
  </article>`).join("")}
</main>
<section class="about">
  <h2>About</h2>
  <p>${esc(p.bio)}</p>
  <ul class="skills">${p.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
</section>
<footer class="foot"><a href="mailto:${email(p)}">${email(p)}</a>${presetFooter(p)}</footer>`,
  css: `
body { padding: 0 clamp(16px, 4vw, 48px); }
.top { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; padding: 24px 0; }
.mark { font: 700 1.05rem var(--font-display); text-decoration: none; }
.btn { background: var(--ink); color: var(--bg); padding: 10px 18px; border-radius: var(--radius); text-decoration: none; font-weight: 600; font-size: 14px; transition: transform 160ms var(--ease), background 160ms var(--ease); }
.btn:hover { background: var(--accent); color: var(--on-accent); }
.btn:active { transform: scale(0.97); }
.hero { max-width: 1200px; margin: 0 auto; padding: 10vh 0 8vh; }
.hero h1 { font-size: clamp(2.4rem, 6.5vw, 5.4rem); letter-spacing: -0.035em; max-width: 16ch; margin-top: 20px; }
.hero h1.long { font-size: clamp(2rem, 4.6vw, 3.8rem); max-width: 22ch; }
.cases { max-width: 1200px; margin: 0 auto; display: grid; gap: 24px; }
.case { display: grid; grid-template-columns: 1.2fr 1fr; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
.case.flip .art { order: 2; }
.art { color: var(--accent); background: var(--bg); min-height: 360px; }
.art svg { width: 100%; height: 100%; min-height: 360px; transition: transform 600ms var(--ease); }
.case:hover .art svg { transform: scale(1.03); }
.body { padding: clamp(24px, 4vw, 48px); display: flex; flex-direction: column; gap: 14px; }
.body h2 { font-size: clamp(1.8rem, 3.5vw, 2.6rem); letter-spacing: -0.02em; }
.sum { font-size: 1.1rem; }
.metric { font: 700 clamp(2.4rem, 5vw, 3.6rem)/1 var(--font-display); color: var(--accent); margin-top: auto; }
.more { font-weight: 600; text-decoration: none; }
.more span { display: inline-block; transition: transform 200ms var(--ease); }
.more:hover span { transform: translateX(4px); }
.about { max-width: 760px; margin: 0 auto; padding: 14vh 0 8vh; }
.about h2 { font-size: 2rem; margin-bottom: 20px; }
.about p { font-size: 1.2rem; }
.skills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 28px; }
.skills li { border: 1px solid var(--line); padding: 6px 12px; border-radius: var(--radius); font-size: 14px; }
.foot { max-width: 1200px; margin: 0 auto; padding: 48px 0; border-top: 1px solid var(--line); display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
@media (max-width: 820px) { .case { grid-template-columns: 1fr; } .case.flip .art { order: 0; } .art, .art svg { min-height: 220px; } }`,
};
