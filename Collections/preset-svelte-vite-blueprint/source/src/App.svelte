<!--
  Ledger: a Svelte preset from The Folio Club. All content comes from data.json:
  edit that file to make it yours. Every person and project in it is sample content.
-->
<script>
  import data from "./data.json";

  const p = data.person;
  const stack = [...new Set(p.projects.flatMap((x) => x.stack))];
  let hover = $state(null);
  const uses = (x) => hover && x.stack.includes(hover);
</script>

<header>
  <p class="kicker">{p.role} · {p.location}</p>
  <h1>{p.name}</h1>
  <p class="lede">{p.tagline}</p>
</header>

<main>
  <section class="ledger" aria-labelledby="work">
    <h2 id="work">Work, by what it was built with</h2>
    <ul class="stack" aria-label="Technologies: hover or focus one to light up its projects">
      {#each stack as s}
        <li>
          <button
            type="button"
            class:on={hover === s}
            onmouseenter={() => (hover = s)}
            onmouseleave={() => (hover = null)}
            onfocus={() => (hover = s)}
            onblur={() => (hover = null)}
          >{s}</button>
        </li>
      {/each}
    </ul>
    <ol class="rows">
      {#each p.projects as x}
        <li class:lit={uses(x)} class:dim={hover && !uses(x)}>
          <span class="y">{x.year}</span>
          <span class="n">{x.name}</span>
          <span class="s">{x.summary}</span>
          <span class="m">{x.metric}</span>
        </li>
      {/each}
    </ol>
  </section>

  <section class="two" aria-labelledby="about">
    <h2 id="about">About</h2>
    <div>
      <p class="bio">{p.bio}</p>
      <p class="muted">Now: {p.now}</p>
    </div>
  </section>

  <section class="two" aria-labelledby="xp">
    <h2 id="xp">Record</h2>
    <dl class="xp">
      {#each p.experience as e}
        <dt>{e.period}</dt>
        <dd><strong>{e.role}</strong>, {e.org}. <span class="muted">{e.note}</span></dd>
      {/each}
    </dl>
  </section>
</main>

<footer>
  <a href={`mailto:${p.id}@example.com`}>{p.id}@example.com</a>
  <p class="note">Svelte preset from The Folio Club · {p.name} is sample content · edit src/data.json</p>
</footer>

<style>
  :global(*, *::before, *::after) { box-sizing: border-box; }
  :global(body) { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.6 var(--font-text); }
  :global(a) { color: inherit; text-underline-offset: 0.2em; }
  :global(a:hover) { color: var(--accent); }
  :global(:focus-visible) { outline: 2px solid var(--accent); outline-offset: 3px; }
  :global(#app) { max-width: 1040px; margin: 0 auto; padding: 0 clamp(20px, 5vw, 48px); }
  h1, h2 { font-family: var(--font-display); margin: 0; line-height: 1.05; }
  p { margin: 0; }
  header { padding: 14vh 0 8vh; }
  .kicker { font: 500 13px var(--font-mono); color: var(--muted); text-transform: uppercase; letter-spacing: 0.08em; }
  h1 { font-size: clamp(3rem, 9vw, 6.4rem); letter-spacing: -0.045em; margin: 16px 0 20px; }
  .lede { font-size: clamp(1.2rem, 2.4vw, 1.5rem); max-width: 32ch; }
  section { padding: 56px 0; border-top: 1px solid var(--line); }
  h2 { font-size: 1.5rem; margin-bottom: 20px; }
  .stack { list-style: none; padding: 0; margin: 0 0 24px; display: flex; flex-wrap: wrap; gap: 6px; }
  .stack button { font: 500 14px var(--font-mono); color: var(--ink); background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 6px 12px; cursor: pointer; transition: background 180ms var(--ease), color 180ms var(--ease), border-color 180ms var(--ease); }
  .stack button.on { background: var(--accent); color: var(--on-accent); border-color: var(--accent); }
  .rows { list-style: none; padding: 0; margin: 0; }
  .rows li { display: grid; grid-template-columns: 64px 180px 1fr auto; gap: 20px; align-items: baseline; padding: 18px 0; border-bottom: 1px solid var(--line); transition: opacity 200ms var(--ease), transform 200ms var(--ease); }
  .rows li.dim { opacity: 0.35; }
  .rows li.lit { transform: translateX(6px); }
  .rows li.lit .n { color: var(--accent); }
  .y, .m { font: 13px var(--font-mono); color: var(--muted); }
  .m { color: var(--accent); }
  .n { font: 600 1.2rem var(--font-display); transition: color 200ms var(--ease); }
  .two { display: grid; grid-template-columns: 200px 1fr; gap: 32px; }
  .two h2 { margin: 0; }
  .bio { font-size: 1.15rem; margin-bottom: 12px; max-width: 52ch; }
  .muted { color: var(--muted); }
  .xp { display: grid; grid-template-columns: 130px 1fr; gap: 12px 20px; margin: 0; }
  .xp dt { font: 13px var(--font-mono); color: var(--muted); }
  .xp dd { margin: 0; }
  footer { padding: 64px 0 40px; border-top: 1px solid var(--line); display: grid; gap: 20px; }
  footer a { font: 600 clamp(1.5rem, 5vw, 2.6rem)/1.1 var(--font-display); }
  .note { font: 12px var(--font-mono); color: var(--muted); }
  @media (max-width: 720px) {
    .rows li { grid-template-columns: 1fr; gap: 2px; }
    .two, .xp { grid-template-columns: 1fr; gap: 6px; }
  }
  @media (prefers-reduced-motion: reduce) { .rows li, .stack button, .n { transition: none; } .rows li.lit { transform: none; } }
</style>
