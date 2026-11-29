// Cardstack: one business card in the middle of the screen, with tabs.
import { esc, email, initials, presetFooter } from "../lib.mjs";

export default {
  id: "cardstack",
  name: "Cardstack",
  description: "A single business card centred on the screen, with About, Work and Contact tabs that swap in place.",
  tags: ["one-screen", "tabs", "minimal"],
  js: `// Tabs: arrow keys move between them, as a tablist should.
const tabs = [...document.querySelectorAll('[role="tab"]')];
function select(t) {
  tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1;
    document.getElementById(x.getAttribute("aria-controls")).hidden = !on; });
  t.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => select(t));
  t.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") select(tabs[(i + 1) % tabs.length]);
    if (e.key === "ArrowLeft") select(tabs[(i - 1 + tabs.length) % tabs.length]);
  });
});`,
  render: (p) => `
<main class="stage">
  <article class="card">
    <header class="head">
      <span class="badge" aria-hidden="true">${initials(p.name)}</span>
      <div><h1>${esc(p.name)}</h1><p class="muted">${esc(p.role)} · ${esc(p.location)}</p></div>
    </header>
    <div role="tablist" aria-label="Card sections" class="tabs">
      <button role="tab" id="t1" aria-controls="p1" aria-selected="true">About</button>
      <button role="tab" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">Work</button>
      <button role="tab" id="t3" aria-controls="p3" aria-selected="false" tabindex="-1">Contact</button>
    </div>
    <section role="tabpanel" id="p1" aria-labelledby="t1" class="panel">
      <p class="lede">${esc(p.tagline)}</p>
      <p class="muted">${esc(p.bio)}</p>
    </section>
    <section role="tabpanel" id="p2" aria-labelledby="t2" class="panel" hidden>
      <ul class="work">${p.projects.map((x) => `<li><a href="#"><strong>${esc(x.name)}</strong><span class="mono">${esc(x.metric)}</span></a></li>`).join("")}</ul>
    </section>
    <section role="tabpanel" id="p3" aria-labelledby="t3" class="panel" hidden>
      <a class="mail" href="mailto:${email(p)}">${email(p)}</a>
      <p class="muted">${esc(p.now)}</p>
    </section>
  </article>
  ${presetFooter(p)}
</main>`,
  css: `
.stage { min-height: 100vh; display: grid; place-items: center; align-content: center; gap: 20px; padding: 24px; }
.card { width: min(560px, 100%); background: var(--surface); border: 1px solid var(--line); border-radius: calc(var(--radius) + 6px); padding: clamp(24px, 5vw, 40px); box-shadow: 0 40px 80px -48px rgba(0,0,0,0.55); }
.head { display: flex; gap: 18px; align-items: center; }
.badge { flex: none; width: 64px; height: 64px; border-radius: var(--radius); background: var(--accent); color: var(--on-accent); display: grid; place-items: center; font: 700 22px var(--font-display); }
.head h1 { font-size: clamp(1.6rem, 5vw, 2.2rem); letter-spacing: -0.02em; }
.tabs { display: flex; gap: 4px; margin: 28px 0 20px; background: var(--bg); padding: 4px; border-radius: calc(var(--radius) + 2px); }
.tabs button { flex: 1; border: 0; background: none; color: var(--muted); font: 600 14px var(--font-text); padding: 10px; border-radius: var(--radius); cursor: pointer; transition: background 200ms var(--ease), color 200ms var(--ease); }
.tabs button[aria-selected="true"] { background: var(--surface); color: var(--ink); box-shadow: 0 1px 2px rgba(0,0,0,0.12); }
.panel { min-height: 170px; animation: in 220ms var(--ease); }
@keyframes in { from { opacity: 0; transform: translateY(4px); } }
.lede { font-size: 1.2rem; margin-bottom: 12px; }
.work li a { display: flex; justify-content: space-between; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--line); text-decoration: none; }
.work .mono { color: var(--accent); font-size: 13px; white-space: nowrap; }
.mail { display: block; font: 600 clamp(1.3rem, 4.5vw, 1.8rem)/1.2 var(--font-display); margin-bottom: 12px; word-break: break-all; }`,
};
