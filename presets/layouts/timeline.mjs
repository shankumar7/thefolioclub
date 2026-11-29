// Timeline: the career as one vertical line, projects and roles in order.
import { esc, email, presetFooter } from "../lib.mjs";

export default {
  id: "timeline",
  name: "Timeline",
  description: "A career told on one vertical line: roles and projects merged by year, with an intro and contact at the ends.",
  tags: ["timeline", "career"],
  render: (p) => {
    const items = [
      ...p.experience.map((e) => ({ y: e.period, kind: "Role", title: `${e.role}, ${e.org}`, text: e.note })),
      ...p.projects.map((x) => ({ y: String(x.year), kind: "Project", title: x.name, text: `${x.summary} (${x.metric})` })),
    ].sort((a, b) => parseInt(b.y) - parseInt(a.y));
    return `
<header class="intro">
  <h1>${esc(p.name)}</h1>
  <p class="role">${esc(p.role)} · ${esc(p.location)}</p>
  <p class="lede">${esc(p.bio)}</p>
</header>
<main>
  <h2 class="sr">Timeline</h2>
  <ol class="line">
    ${items.map((it) => `<li class="${it.kind.toLowerCase()}">
      <span class="dot" aria-hidden="true"></span>
      <p class="when mono">${esc(it.y)}</p>
      <div class="card"><p class="kind">${it.kind}</p><h3>${esc(it.title)}</h3><p class="muted">${esc(it.text)}</p></div>
    </li>`).join("")}
    <li class="start"><span class="dot" aria-hidden="true"></span><p class="when mono">Start</p><div class="card"><h3>${esc(p.education)}</h3></div></li>
  </ol>
</main>
<footer class="end">
  <p class="muted">Next on the line?</p>
  <a class="mail" href="mailto:${email(p)}">${email(p)}</a>
  ${presetFooter(p)}
</footer>`;
  },
  css: `
body { max-width: 860px; margin: 0 auto; padding: 0 clamp(20px, 5vw, 40px); }
.intro { padding: 14vh 0 10vh; }
.intro h1 { font-size: clamp(2.8rem, 8vw, 5.6rem); letter-spacing: -0.04em; }
.role { color: var(--accent); font-weight: 600; margin-top: 12px; }
.lede { font-size: 1.2rem; margin-top: 24px; max-width: 46ch; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.line { list-style: none; padding: 0; margin: 0; position: relative; }
.line::before { content: ""; position: absolute; left: 132px; top: 8px; bottom: 8px; width: 2px; background: var(--line); }
.line li { display: grid; grid-template-columns: 112px 1fr; gap: 48px; position: relative; padding-bottom: 36px; }
.dot { position: absolute; left: 126px; top: 6px; width: 14px; height: 14px; border-radius: 50%; background: var(--bg); border: 2px solid var(--accent); }
.role .dot, li.role .dot { background: var(--accent); }
.when { text-align: right; font-size: 13px; color: var(--muted); padding-top: 2px; }
.card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 18px 20px; transition: border-color 200ms var(--ease), transform 200ms var(--ease); }
.card:hover { border-color: var(--accent); transform: translateX(3px); }
.kind { font: 500 11px var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; color: var(--accent); margin-bottom: 6px; }
.card h3 { font: 600 1.15rem/1.3 var(--font-display); margin-bottom: 6px; }
.end { padding: 12vh 0 48px; display: grid; gap: 16px; }
.mail { font: 600 clamp(1.6rem, 5vw, 2.8rem)/1.1 var(--font-display); }
@media (max-width: 640px) {
  .line::before { left: 6px; }
  .line li { grid-template-columns: 1fr; gap: 6px; padding-left: 32px; }
  .dot { left: 0; }
  .when { text-align: left; }
}`,
};
