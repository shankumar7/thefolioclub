// A tiny fake shell. Type `help`. No dependencies.
const screen = document.getElementById("screen");
const form = document.getElementById("prompt");
const input = document.getElementById("cmd");
const hints = document.getElementById("hints");
const history = [];
let historyIndex = -1;

const banner = `<span class="ascii">     _
  __| | __ _ _ __   ___
 / _\` |/ _\` | '_ \\ / _ \\
| (_| | (_| | |_) | (_) |
 \\__,_|\\__,_| .__/ \\___/
            |_|</span>
Dapo Ige — full-stack developer, Lagos 🇳🇬
Type <span class="accent">help</span> to look around, or tap a command below.
`;

const commands = {
  help: () => `available commands:
  <span class="accent">about</span>      who is dapo
  <span class="accent">projects</span>   things I've shipped
  <span class="accent">skills</span>     tools I reach for
  <span class="accent">contact</span>    say hi
  <span class="accent">resume</span>     the boring-but-useful version
  <span class="accent">clear</span>      clean the screen
  <span class="dim">(↑/↓ for history, tab to autocomplete)</span>`,
  about: () => `I build web apps end-to-end — from Postgres schemas to the last pixel.
Currently leading a team of four at a logistics startup, moving
1.2M parcels a month across West Africa. I like boring tech,
fast feedback loops and teaching people to code on weekends.`,
  projects: () => `<span class="green">▸ routewise</span>     route optimisation for last-mile riders (Go, PostGIS)
<span class="green">▸ naija-tax</span>     open-source PAYE calculator, 40k monthly users (TS)
<span class="green">▸ kitchenline</span>   real-time order board for restaurants (Elixir, LiveView)
<span class="green">▸ this site</span>      a terminal in 120 lines of vanilla JS`,
  skills: () => {
    const bar = (n) => "█".repeat(n) + "░".repeat(10 - n);
    return [
      ["TypeScript", 9], ["Go", 8], ["Postgres", 8], ["React", 8], ["Elixir", 6], ["Kubernetes", 5],
    ].map(([s, n]) => `${s.padEnd(12)} <span class="green">${bar(n)}</span>`).join("\n");
  },
  contact: () => `email    <a href="#">dapo@ige.dev</a>
github   <a href="#">github.com/dapoige</a>
mastodon <a href="#">@dapo@hachyderm.io</a>`,
  resume: () => `<span class="pink">2024–now</span>  Lead engineer, Swiftbox
<span class="pink">2021–24</span>   Full-stack engineer, Paystride
<span class="pink">2019–21</span>   Junior dev → mid, Andela
<span class="pink">edu</span>       B.Sc. Computer Science, UNILAG`,
  sudo: () => `<span class="pink">nice try.</span> this incident will be reported. 🙂`,
  ls: () => `about  projects  skills  contact  resume`,
  whoami: () => "a visitor with good taste in portfolios",
};

function print(html, cls) {
  const div = document.createElement("div");
  if (cls) div.className = cls;
  div.innerHTML = html;
  screen.appendChild(div);
  screen.scrollTop = screen.scrollHeight;
}

function run(raw) {
  const cmd = raw.trim();
  print(`<span class="user">dapo@ige</span>:<span class="path">~</span>$ ${cmd.replace(/</g, "&lt;")}`, "cmd-echo");
  if (!cmd) return;
  history.unshift(cmd);
  historyIndex = -1;
  const name = cmd.split(/\s+/)[0].toLowerCase();
  if (name === "clear") { screen.innerHTML = ""; return; }
  const fn = commands[name];
  print(fn ? fn() : `zsh: command not found: ${name.replace(/</g, "&lt;")} — try <span class="accent">help</span>`);
  print("&nbsp;");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  run(input.value);
  input.value = "";
});

input.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && history.length) {
    historyIndex = Math.min(historyIndex + 1, history.length - 1);
    input.value = history[historyIndex];
    e.preventDefault();
  } else if (e.key === "ArrowDown") {
    historyIndex = Math.max(historyIndex - 1, -1);
    input.value = historyIndex === -1 ? "" : history[historyIndex];
    e.preventDefault();
  } else if (e.key === "Tab") {
    const match = Object.keys(commands).find((c) => c.startsWith(input.value.trim()));
    if (match && input.value.trim()) input.value = match;
    e.preventDefault();
  }
});

["about", "projects", "skills", "contact", "resume", "clear"].forEach((c) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = c;
  b.addEventListener("click", () => { run(c); input.focus(); });
  hints.appendChild(b);
});

document.querySelector(".window").addEventListener("click", (e) => {
  if (e.target.tagName !== "A" && e.target.tagName !== "BUTTON" && !window.getSelection().toString()) input.focus();
});

print(banner);
run("about");
if (window.top === window) input.focus({ preventScroll: true });
