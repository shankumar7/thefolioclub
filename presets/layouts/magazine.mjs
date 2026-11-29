// Magazine: an editorial front page with masthead, columns and a pull quote.
import { esc, email, presetFooter, projectArt } from "../lib.mjs";

export default {
  id: "magazine",
  name: "Magazine",
  description: "An editorial front page: masthead, a lead story about the person, a pull quote and the projects as articles.",
  tags: ["editorial", "columns"],
  render: (p) => `
<header class="mast">
  <p class="issue mono">Issue ${new Date().getFullYear()} · ${esc(p.location)}</p>
  <h1>${esc(p.name)}</h1>
  <nav aria-label="Sections"><a href="#lead">Profile</a><a href="#work">Work</a><a href="#cv">Record</a><a href="mailto:${email(p)}">Write</a></nav>
</header>
<main>
  <article id="lead" class="lead">
    <h2>${esc(p.tagline)}</h2>
    <p class="standfirst">${esc(p.role)}. ${esc(p.bio)}</p>
    <blockquote>“${esc(p.now)}”</blockquote>
  </article>
  <section id="work" class="work">
    <h2 class="sec">Work</h2>
    <div class="cols">
      ${p.projects.map((x, i) => `<article class="story ${i === 0 ? "first" : ""}">
        <a href="#" class="pic">${projectArt(x.name, i + 2)}</a>
        <p class="kicker mono">${x.year} · ${esc(x.metric)}</p>
        <h3><a href="#">${esc(x.name)}</a></h3>
        <p>${esc(x.summary)}</p>
      </article>`).join("")}
    </div>
  </section>
  <section id="cv" class="cv">
    <h2 class="sec">Record</h2>
    <div class="cv-grid">
      ${p.experience.map((e) => `<div><p class="mono muted">${esc(e.period)}</p><h3>${esc(e.org)}</h3><p>${esc(e.role)}. ${esc(e.note)}</p></div>`).join("")}
      <div><p class="mono muted">Education</p><h3>${esc(p.education)}</h3><p class="muted">${p.skills.slice(0, 5).map(esc).join(", ")}</p></div>
    </div>
  </section>
</main>
<footer class="colophon"><a href="mailto:${email(p)}">${email(p)}</a>${presetFooter(p)}</footer>`,
  css: `
body { max-width: 1200px; margin: 0 auto; padding: 0 clamp(16px, 4vw, 40px); }
.mast { text-align: center; padding: 32px 0 0; border-bottom: 4px double var(--ink); }
.issue { font-size: 12px; color: var(--muted); letter-spacing: 0.12em; text-transform: uppercase; }
.mast h1 { font-size: clamp(3rem, 11vw, 8rem); letter-spacing: -0.04em; line-height: 0.95; margin: 12px 0 20px; }
.mast nav { display: flex; justify-content: center; gap: 28px; padding: 12px 0; border-top: 1px solid var(--line); font: 500 13px var(--font-mono); text-transform: uppercase; letter-spacing: 0.08em; }
.mast nav a { text-decoration: none; }
.lead { display: grid; grid-template-columns: 1.3fr 1fr; gap: 40px; padding: 56px 0; border-bottom: 1px solid var(--line); }
.lead h2 { font-size: clamp(2rem, 4.5vw, 3.6rem); letter-spacing: -0.03em; grid-row: span 2; }
.standfirst { font-size: 1.2rem; column-count: 1; }
blockquote { margin: 0; padding-left: 20px; border-left: 4px solid var(--accent); font: italic 1.4rem/1.35 var(--font-display); }
.sec { font: 600 13px var(--font-mono); text-transform: uppercase; letter-spacing: 0.12em; padding: 16px 0; border-bottom: 1px solid var(--ink); margin-bottom: 28px; }
.work { padding: 48px 0; }
.cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
.story.first { grid-column: span 3; display: grid; grid-template-columns: 1.4fr 1fr; gap: 32px; align-items: end; }
.story.first .pic { grid-row: span 3; }
.pic { display: block; color: var(--accent); background: var(--surface); border-radius: var(--radius); overflow: hidden; margin-bottom: 14px; }
.pic svg { width: 100%; height: 200px; transition: transform 500ms var(--ease); }
.story.first .pic svg { height: 320px; }
.pic:hover svg { transform: scale(1.03); }
.kicker { font-size: 12px; color: var(--accent); text-transform: uppercase; letter-spacing: 0.08em; }
.story h3 { font-size: 1.5rem; margin: 6px 0 10px; }
.story.first h3 { font-size: 2.4rem; }
.story h3 a { text-decoration: none; }
.cv { padding: 48px 0; }
.cv-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
.cv-grid h3 { font-size: 1.2rem; margin: 6px 0; }
.colophon { border-top: 4px double var(--ink); padding: 32px 0 48px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
@media (max-width: 900px) { .lead, .story.first { grid-template-columns: 1fr; } .cols, .cv-grid { grid-template-columns: 1fr 1fr; } .story.first { grid-column: span 2; } }
@media (max-width: 560px) { .cols, .cv-grid { grid-template-columns: 1fr; } .story.first { grid-column: auto; } .mast nav { gap: 14px; flex-wrap: wrap; } }`,
};
