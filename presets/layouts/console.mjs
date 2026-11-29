// Console: a shell session. Each section is a command and its output.
import { esc, email, presetFooter } from "../lib.mjs";

const user = (p) => p.id;

export default {
  id: "console",
  name: "Console",
  description: "A shell session as a portfolio: each section is a command, whoami, ls projects, cat experience, with a blinking prompt.",
  tags: ["terminal", "monospace"],
  render: (p) => `
<main class="term" aria-label="Portfolio as a terminal session">
  <div class="bar" aria-hidden="true"><span></span><span></span><span></span><p>${user(p)}@portfolio: ~</p></div>
  <div class="screen">
    <p class="cmd"><span class="ps">${user(p)}@portfolio:~$</span> whoami</p>
    <h1>${esc(p.name)}</h1>
    <p>${esc(p.role)} · ${esc(p.location)}</p>
    <p class="muted"># ${esc(p.tagline)}</p>

    <p class="cmd"><span class="ps">${user(p)}@portfolio:~$</span> cat about.txt</p>
    <p class="out">${esc(p.bio)}</p>

    <p class="cmd"><span class="ps">${user(p)}@portfolio:~$</span> ls -l projects/</p>
    <table class="ls"><tbody>
      ${p.projects.map((x) => `<tr><td class="muted">drwxr-xr-x</td><td class="muted">${x.year}</td><td><a href="#">${esc(x.name)}/</a></td><td class="muted hide-sm">${esc(x.summary)}</td></tr>`).join("")}
    </tbody></table>

    <p class="cmd"><span class="ps">${user(p)}@portfolio:~$</span> cat experience.log</p>
    <ul class="log">${p.experience.map((e) => `<li><span class="ok">[ok]</span> <span class="muted">${esc(e.period)}</span> ${esc(e.role)} @ ${esc(e.org)}</li>`).join("")}</ul>

    <p class="cmd"><span class="ps">${user(p)}@portfolio:~$</span> echo $SKILLS</p>
    <p class="out">${p.skills.map(esc).join("  ")}</p>

    <p class="cmd"><span class="ps">${user(p)}@portfolio:~$</span> mail <a href="mailto:${email(p)}">${email(p)}</a></p>
    <p class="cmd"><span class="ps">${user(p)}@portfolio:~$</span> <span class="caret" aria-hidden="true"></span></p>
  </div>
</main>
<footer>${presetFooter(p)}</footer>`,
  css: `
body { font-family: var(--font-mono); font-size: 15px; padding: clamp(12px, 4vw, 48px); }
.term { max-width: 980px; margin: 0 auto; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; box-shadow: 0 30px 80px -40px rgba(0,0,0,0.5); }
.bar { display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-bottom: 1px solid var(--line); }
.bar span { width: 11px; height: 11px; border-radius: 50%; background: var(--line); }
.bar span:first-child { background: var(--accent); }
.bar p { margin: 0 auto; color: var(--muted); font-size: 12px; transform: translateX(-28px); }
.screen { padding: clamp(18px, 4vw, 36px); display: grid; gap: 10px; }
.screen h1 { font: 700 clamp(1.8rem, 5vw, 3rem)/1.1 var(--font-mono); color: var(--accent); letter-spacing: -0.02em; }
.cmd { margin-top: 18px; }
.ps { color: var(--accent); }
.out { max-width: 70ch; }
.ls { border-collapse: collapse; width: 100%; }
.ls td { padding: 4px 16px 4px 0; vertical-align: top; }
.ls a { color: var(--accent); }
.log li { padding: 2px 0; }
.ok { color: var(--accent); }
.caret { display: inline-block; width: 9px; height: 18px; vertical-align: -3px; background: var(--accent); animation: blink 1.1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
footer { max-width: 980px; margin: 20px auto 0; }
@media (max-width: 640px) { .hide-sm { display: none; } body { font-size: 14px; } }`,
};
