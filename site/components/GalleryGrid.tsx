"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import PortfolioCard from "@/components/PortfolioCard";
import type { PortfolioSummary as Portfolio } from "@/lib/types";
import { BASE_PATH } from "@/lib/config";

type Sort = "newest" | "updated" | "oldest" | "az";
type Kind = "all" | "live" | "link";

const SORTS: { value: Sort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "updated", label: "Recently updated" },
  { value: "oldest", label: "Oldest" },
  { value: "az", label: "A to Z" },
];
const KINDS: { value: Kind; label: string }[] = [
  { value: "all", label: "All" },
  { value: "live", label: "Live preview" },
  { value: "link", label: "Link only" },
];
const TAG_LIMIT = 10;
const PAGE = 24;
type Made = "all" | "people" | "listed" | "presets";
const MADE: { value: Made; label: string }[] = [
  { value: "all", label: "All" },
  { value: "people", label: "Submitted" },
  { value: "listed", label: "Listed" },
  { value: "presets", label: "Presets" },
];

interface Filters {
  q: string;
  tag: string | null;
  tech: string | null;
  kind: Kind;
  made: Made;
  sort: Sort;
}
const DEFAULTS: Filters = { q: "", tag: null, tech: null, kind: "all", made: "all", sort: "newest" };

function readUrl(): Filters {
  const p = new URLSearchParams(window.location.search);
  const kind = p.get("kind") as Kind;
  const sort = p.get("sort") as Sort;
  const made = p.get("made") as Made;
  return {
    q: p.get("q") || "",
    tag: p.get("tag"),
    tech: p.get("tech"),
    kind: KINDS.some((k) => k.value === kind) ? kind : "all",
    made: MADE.some((m) => m.value === made) ? made : "all",
    sort: SORTS.some((s) => s.value === sort) ? sort : "newest",
  };
}

function writeUrl(f: Filters) {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.tag) p.set("tag", f.tag);
  if (f.tech) p.set("tech", f.tech);
  if (f.kind !== "all") p.set("kind", f.kind);
  if (f.made !== "all") p.set("made", f.made);
  if (f.sort !== "newest") p.set("sort", f.sort);
  const qs = p.toString();
  window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
}

export default function GalleryGrid({
  initial,
  total,
  allTags,
  allTech,
}: {
  /** The newest page of cards, in the HTML so the gallery shows at once and without script. */
  initial: Portfolio[];
  total: number;
  allTags: { value: string; count: number }[];
  allTech: { value: string; count: number }[];
}) {
  const router = useRouter();
  const [f, setF] = useState<Filters>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const [allTagsOpen, setAllTagsOpen] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const [portfolios, setPortfolios] = useState<Portfolio[]>(initial);
  const loaded = portfolios.length >= total;

  // The full list lives in api/gallery.json (built with the site); fetch it once.
  useEffect(() => {
    let alive = true;
    fetch(`${BASE_PATH}/api/gallery.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((all: Portfolio[]) => alive && setPortfolios(all))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    setF(readUrl());
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) writeUrl(f);
  }, [f, ready]);

  const update = (patch: Partial<Filters>) => {
    setF((prev) => ({ ...prev, ...patch }));
    setShown(PAGE);
  };

  const filtered = useMemo(() => {
    const words = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const list = portfolios.filter((p) => {
      const hay = [p.title, p.name, p.author, p.host, p.category, p.description, ...p.tech, ...p.tags].join(" ").toLowerCase();
      return (
        words.every((w) => hay.includes(w)) &&
        (!f.tag || p.tags.includes(f.tag)) &&
        (!f.tech || p.tech.some((t) => t.toLowerCase() === f.tech!.toLowerCase())) &&
        (f.kind === "all" || (f.kind === "link" ? p.type === "external" : p.type !== "external")) &&
        (f.made === "all" ||
          (f.made === "presets" ? Boolean(p.preset) : f.made === "listed" ? Boolean(p.listed) : !p.preset && !p.listed))
      );
    });
    const by = {
      newest: (a: Portfolio, b: Portfolio) => b.accession.localeCompare(a.accession),
      oldest: (a: Portfolio, b: Portfolio) => a.accession.localeCompare(b.accession),
      az: (a: Portfolio, b: Portfolio) => a.title.localeCompare(b.title),
      updated: (a: Portfolio, b: Portfolio) => b.updatedAt.localeCompare(a.updatedAt),
    }[f.sort];
    return [...list].sort(by);
  }, [portfolios, f]);

  const visibleTags = allTagsOpen ? allTags : allTags.filter((t, i) => i < TAG_LIMIT || t.value === f.tag);
  const filtersOn = Boolean(f.q || f.tag || f.tech || f.kind !== "all" || f.made !== "all");
  const visible = filtered.slice(0, shown);

  function surprise() {
    const pool = filtered.length ? filtered : portfolios;
    if (pool.length) router.push(`/portfolio/${pool[Math.floor(Math.random() * pool.length)].slug}/`);
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="grid gap-3">
        <label className="relative block">
          <span className="sr-only">Search portfolios</span>
          <Icon name="search" size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input
            type="search"
            value={f.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Search by name, site, technology or tag"
            className="field pl-9"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-md bg-sunk p-0.5" role="group" aria-label="Made by">
            {MADE.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => update({ made: m.value })}
                aria-pressed={f.made === m.value}
                className={`h-9 rounded-[2px] px-3 text-small font-medium transition-[background-color,color,box-shadow] duration-state ease-out ${
                  f.made === m.value ? "bg-card text-ink shadow-[0_1px_2px_rgb(var(--c-ink)/0.12)]" : "text-ink-soft hover:text-ink"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div className="flex rounded-md bg-sunk p-0.5" role="group" aria-label="Kind of portfolio">
            {KINDS.map((k) => (
              <button
                key={k.value}
                type="button"
                onClick={() => update({ kind: k.value })}
                aria-pressed={f.kind === k.value}
                className={`h-9 rounded-[2px] px-3 text-small font-medium transition-[background-color,color,box-shadow] duration-state ease-out ${
                  f.kind === k.value ? "bg-card text-ink shadow-[0_1px_2px_rgb(var(--c-ink)/0.12)]" : "text-ink-soft hover:text-ink"
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>
          <label className="sr-only" htmlFor="sort">
            Sort
          </label>
          <select id="sort" value={f.sort} onChange={(e) => update({ sort: e.target.value as Sort })} className="field !w-auto pr-8">
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          {allTech.length > 0 && (
            <>
              <label className="sr-only" htmlFor="tech">
                Technology
              </label>
              <select id="tech" value={f.tech || ""} onChange={(e) => update({ tech: e.target.value || null })} className="field !w-auto max-w-[11rem] pr-8">
                <option value="">Any technology</option>
                {allTech.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.value} ({t.count})
                  </option>
                ))}
              </select>
            </>
          )}
          <button type="button" onClick={surprise} className="btn-secondary">
            <Icon name="shuffle" size={16} />
            Surprise me
          </button>
        </div>
      </div>

      {/* Tags */}
      {allTags.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by tag">
          {visibleTags.map((t) => {
            const on = f.tag === t.value;
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => update({ tag: on ? null : t.value })}
                aria-pressed={on}
                className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-micro font-medium transition-[background-color,border-color,color,transform] duration-hover ease-out motion-safe:active:scale-[0.96] ${
                  on ? "border-ink bg-ink text-paper" : "border-line text-ink-soft hover:border-ink/40 hover:text-ink"
                }`}
              >
                {t.value}
                <span className={`font-mono ${on ? "text-paper/80" : "text-ink-soft"}`}>{t.count}</span>
              </button>
            );
          })}
          {allTags.length > TAG_LIMIT && (
            <button type="button" onClick={() => setAllTagsOpen((v) => !v)} className="btn-quiet btn-sm">
              {allTagsOpen ? "Fewer tags" : `${allTags.length - TAG_LIMIT} more tags`}
            </button>
          )}
        </div>
      )}

      <div className="mt-8 flex h-8 items-center justify-between border-b border-line pb-3 text-small text-ink-soft">
        <p aria-live="polite">
          <span className="font-mono text-ink">{loaded ? filtered.length : "…"}</span> of {total} portfolios
          {!loaded && <span className="ml-2">Loading the full list…</span>}
        </p>
        {filtersOn && (
          <button type="button" onClick={() => { setF({ ...DEFAULTS, sort: f.sort }); setShown(PAGE); }} className="inline-flex items-center gap-1 font-medium text-ink transition-colors duration-hover hover:text-accent">
            <Icon name="x" size={14} />
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-h2 text-ink">Nothing in the drawer.</p>
          <p className="mt-2 text-small text-ink-soft">No portfolio matches those filters. Try another word or tag.</p>
          <button type="button" onClick={() => { setF(DEFAULTS); setShown(PAGE); }} className="btn-secondary mt-6">
            Clear filters
          </button>
        </div>
      ) : (
        <>
        <h2 className="sr-only">Results</h2>
        {/* Keyed by the filters so the whole result set settles in once per change. */}
        <ul key={`${f.q}|${f.tag}|${f.tech}|${f.kind}|${f.made}|${f.sort}`} className={`mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 ${ready ? "results-in" : ""}`}>
          {visible.map((p, i) => (
            // Cards added by "Show more" settle in as one batch, the same motion as a filter change.
            <li key={p.slug} className={shown > PAGE && i >= shown - PAGE ? "results-in" : undefined}>
              <PortfolioCard portfolio={p} eager={i < 3} />
            </li>
          ))}
        </ul>
        {filtered.length > shown && (
          <div className="mt-14 flex flex-col items-center gap-3">
            <p className="text-small text-ink-soft">
              Showing <span className="font-mono text-ink">{shown}</span> of {filtered.length}
            </p>
            <button type="button" onClick={() => setShown((n) => n + PAGE)} className="btn-secondary !h-11 !px-5">
              Show {Math.min(PAGE, filtered.length - shown)} more
            </button>
          </div>
        )}
        </>
      )}
    </div>
  );
}
