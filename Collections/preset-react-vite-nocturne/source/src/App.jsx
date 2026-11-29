// Spotlight: a React preset from The Folio Club. All content comes from data.json:
// edit that file to make it yours. Every person and project in it is sample content.
import { useMemo, useState } from "react";
import data from "./data.json";

function Filter({ stacks, active, onChange }) {
  return (
    <div className="filter" role="group" aria-label="Filter projects by technology">
      {["All", ...stacks].map((s) => (
        <button key={s} type="button" aria-pressed={active === s} onClick={() => onChange(s)}>
          {s}
        </button>
      ))}
    </div>
  );
}

function Project({ project, open, onToggle }) {
  return (
    <li className={`project ${open ? "open" : ""}`}>
      <button type="button" className="head" aria-expanded={open} onClick={onToggle}>
        <span className="year">{project.year}</span>
        <span className="name">{project.name}</span>
        <span className="metric">{project.metric}</span>
        <span className="plus" aria-hidden="true">+</span>
      </button>
      <div className="body" hidden={!open}>
        <p>{project.summary}</p>
        <ul className="chips">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </li>
  );
}

export default function App() {
  const p = data.person;
  const stacks = useMemo(() => [...new Set(p.projects.flatMap((x) => x.stack))], [p]);
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState(p.projects[0]?.name);
  const shown = p.projects.filter((x) => active === "All" || x.stack.includes(active));

  return (
    <>
      <header className="hero">
        <p className="kicker">{p.role} · {p.location}</p>
        <h1>{p.name}</h1>
        <p className="lede">{p.tagline}</p>
        <a className="cta" href={`mailto:${p.id}@example.com`}>Get in touch</a>
      </header>

      <main>
        <section aria-labelledby="work">
          <div className="row">
            <h2 id="work">Work</h2>
            <Filter stacks={stacks} active={active} onChange={setActive} />
          </div>
          <ul className="projects">
            {shown.map((x) => (
              <Project key={x.name} project={x} open={open === x.name} onToggle={() => setOpen(open === x.name ? null : x.name)} />
            ))}
          </ul>
          {shown.length === 0 && <p className="empty">Nothing with {active} yet.</p>}
        </section>

        <section className="split" aria-labelledby="about">
          <h2 id="about">About</h2>
          <div>
            <p className="bio">{p.bio}</p>
            <p className="muted">Now: {p.now}</p>
          </div>
        </section>

        <section className="split" aria-labelledby="xp">
          <h2 id="xp">Experience</h2>
          <ol className="xp">
            {p.experience.map((e) => (
              <li key={e.org}><span className="muted">{e.period}</span><strong>{e.role}</strong><span>{e.org}</span></li>
            ))}
          </ol>
        </section>
      </main>

      <footer>
        <a href={`mailto:${p.id}@example.com`}>{p.id}@example.com</a>
        <p className="note">React preset from The Folio Club · {p.name} is sample content · edit src/data.json</p>
      </footer>
    </>
  );
}
