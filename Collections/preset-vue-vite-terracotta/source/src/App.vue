<!--
  Dossier: a Vue preset from The Folio Club. All content comes from data.json:
  edit that file to make it yours. Every person and project in it is sample content.
-->
<script setup>
import { computed, ref } from "vue";
import data from "./data.json";

const p = data.person;
const tabs = ["Work", "Experience", "About"];
const tab = ref("Work");
const sort = ref("newest");
const projects = computed(() =>
  [...p.projects].sort((a, b) => (sort.value === "newest" ? b.year - a.year : a.name.localeCompare(b.name)))
);

function onKey(e, i) {
  const next = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
  if (!next) return;
  tab.value = tabs[(i + next + tabs.length) % tabs.length];
  e.currentTarget.parentElement.children[(i + next + tabs.length) % tabs.length].focus();
}
</script>

<template>
  <div class="page">
    <header class="id">
      <div class="stamp" aria-hidden="true">{{ p.name.split(" ").map((w) => w[0]).join("").slice(0, 2) }}</div>
      <div>
        <p class="kicker">File · {{ p.location }}</p>
        <h1>{{ p.name }}</h1>
        <p class="role">{{ p.role }}</p>
      </div>
    </header>
    <p class="lede">{{ p.tagline }}</p>

    <div class="tabs" role="tablist" aria-label="Dossier sections">
      <button
        v-for="(t, i) in tabs"
        :key="t"
        role="tab"
        :id="`tab-${t}`"
        :aria-selected="tab === t"
        :aria-controls="`panel-${t}`"
        :tabindex="tab === t ? 0 : -1"
        @click="tab = t"
        @keydown="onKey($event, i)"
      >{{ t }}</button>
    </div>

    <Transition name="swap" mode="out-in">
      <section v-if="tab === 'Work'" key="work" role="tabpanel" id="panel-Work" aria-labelledby="tab-Work" class="panel">
        <label class="sort">Sort
          <select v-model="sort"><option value="newest">Newest first</option><option value="az">A to Z</option></select>
        </label>
        <article v-for="x in projects" :key="x.name" class="entry">
          <p class="meta">{{ x.year }} · {{ x.stack.join(", ") }}</p>
          <h2>{{ x.name }}</h2>
          <p>{{ x.summary }}</p>
          <p class="metric">{{ x.metric }}</p>
        </article>
      </section>
      <section v-else-if="tab === 'Experience'" key="xp" role="tabpanel" id="panel-Experience" aria-labelledby="tab-Experience" class="panel">
        <article v-for="e in p.experience" :key="e.org" class="entry">
          <p class="meta">{{ e.period }}</p>
          <h2>{{ e.role }}, {{ e.org }}</h2>
          <p>{{ e.note }}</p>
        </article>
        <p class="meta">{{ p.education }}</p>
      </section>
      <section v-else key="about" role="tabpanel" id="panel-About" aria-labelledby="tab-About" class="panel">
        <p class="bio">{{ p.bio }}</p>
        <p class="meta">Now: {{ p.now }}</p>
        <ul class="skills"><li v-for="s in p.skills" :key="s">{{ s }}</li></ul>
      </section>
    </Transition>

    <footer>
      <a :href="`mailto:${p.id}@example.com`">{{ p.id }}@example.com</a>
      <p class="note">Vue preset from The Folio Club · {{ p.name }} is sample content · edit src/data.json</p>
    </footer>
  </div>
</template>

<style>
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.6 var(--font-text); }
h1, h2 { font-family: var(--font-display); margin: 0; line-height: 1.1; }
p { margin: 0; }
a { color: inherit; text-underline-offset: 0.2em; }
a:hover { color: var(--accent); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
::selection { background: var(--accent); color: var(--on-accent); }
.page { max-width: 820px; margin: 0 auto; padding: 12vh clamp(20px, 5vw, 40px) 48px; }
.id { display: flex; gap: 24px; align-items: center; }
.stamp { flex: none; width: 88px; height: 88px; border: 2px solid var(--accent); color: var(--accent); border-radius: var(--radius); display: grid; place-items: center; font: 700 28px var(--font-display); transform: rotate(-4deg); }
.kicker, .meta { font: 13px var(--font-mono); color: var(--muted); }
h1 { font-size: clamp(2.4rem, 7vw, 4.4rem); letter-spacing: -0.035em; }
.role { color: var(--accent); font-weight: 600; margin-top: 6px; }
.lede { font-size: 1.3rem; margin: 40px 0; max-width: 34ch; }
.tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--line); }
.tabs button { font: 600 15px var(--font-text); color: var(--muted); background: none; border: 0; padding: 12px 16px; border-bottom: 2px solid transparent; margin-bottom: -1px; cursor: pointer; transition: color 180ms var(--ease), border-color 180ms var(--ease); }
.tabs button[aria-selected="true"] { color: var(--ink); border-color: var(--accent); }
.panel { padding: 28px 0; display: grid; gap: 22px; }
.sort { justify-self: end; font-size: 14px; color: var(--muted); display: flex; gap: 8px; align-items: center; }
.sort select { font: inherit; color: var(--ink); background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 6px 8px; }
.entry { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 22px; transition: border-color 180ms var(--ease), transform 180ms var(--ease); }
.entry:hover { border-color: var(--accent); transform: translateY(-2px); }
.entry h2 { font-size: 1.4rem; margin: 6px 0 8px; }
.metric { font: 700 1.6rem var(--font-display); color: var(--accent); margin-top: 10px; }
.bio { font-size: 1.15rem; }
.skills { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.skills li { border: 1px solid var(--line); border-radius: 999px; padding: 4px 12px; font-size: 14px; }
footer { margin-top: 56px; padding-top: 28px; border-top: 1px solid var(--line); display: grid; gap: 16px; }
footer a { font: 600 1.8rem var(--font-display); }
.note { font: 12px var(--font-mono); color: var(--muted); }
.swap-enter-active, .swap-leave-active { transition: opacity 180ms var(--ease), transform 180ms var(--ease); }
.swap-enter-from { opacity: 0; transform: translateY(6px); }
.swap-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; } }
</style>
