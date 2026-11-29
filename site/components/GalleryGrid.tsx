"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import PortfolioCard from "@/components/PortfolioCard";
import type { Portfolio } from "@/lib/types";

type Sort = "newest" | "oldest" | "az" | "updated";
const SORTS: { value: Sort; label: string }[] = [
  { value: "newest", label: "newest" },
  { value: "updated", label: "recently updated" },
  { value: "oldest", label: "oldest" },
  { value: "az", label: "a → z" },
];
const TYPES = ["all", "static", "prebuilt", "external"] as const;

interface Filters {
  q: string;
  tag: string | null;
  tech: string | null;
  type: (typeof TYPES)[number];
  sort: Sort;
}

const DEFAULTS: Filters = { q: "", tag: null, tech: null, type: "all", sort: "newest" };

function readUrl(): Filters {
  if (typeof window === "undefined") return DEFAULTS;
  const p = new URLSearchParams(window.location.search);
  const type = p.get("type") as Filters["type"];
  const sort = p.get("sort") as Sort;
  return {
    q: p.get("q") || "",
    tag: p.get("tag"),
    tech: p.get("tech"),
    type: TYPES.includes(type) ? type : "all",
    sort: SORTS.some((s) => s.value === sort) ? sort : "newest",
  };
}

function writeUrl(f: Filters) {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.tag) p.set("tag", f.tag);
  if (f.tech) p.set("tech", f.tech);
  if (f.type !== "all") p.set("type", f.type);
  if (f.sort !== "newest") p.set("sort", f.sort);
  const qs = p.toString();
  window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded border px-2 py-1 font-mono text-[11px] transition-colors ${
        active ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink-soft hover:border-amber"
      }`}
    >
      {children}
    </button>
  );
}

export default function GalleryGrid({
  portfolios,
  allTags,
  allTech,
}: {
  portfolios: Portfolio[];
  allTags: { value: string; count: number }[];
  allTech: { value: string; count: number }[];
}) {
  const router = useRouter();
  const [f, setF] = useState<Filters>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const [showAllTags, setShowAllTags] = useState(false);
  const TAG_LIMIT = 10;
  const visibleTags = showAllTags ? allTags : allTags.filter((t, i) => i < TAG_LIMIT || t.value === f.tag);

  useEffect(() => {
    setF(readUrl());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) writeUrl(f);
  }, [f, ready]);

  const update = (patch: Partial<Filters>) => setF((prev) => ({ ...prev, ...patch }));

  const filtered = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    const list = portfolios.filter((p) => {
      const haystack = [p.title, p.name, p.author, p.description, ...p.tech, ...p.tags].join(" ").toLowerCase();
      return (
        (!q || q.split(/\s+/).every((word) => haystack.includes(word))) &&
        (!f.tag || p.tags.includes(f.tag)) &&
        (!f.tech || p.tech.some((t) => t.toLowerCase() === f.tech!.toLowerCase())) &&
        (f.type === "all" || p.type === f.type)
      );
    });
    const sorted = [...list];
    if (f.sort === "newest") sorted.sort((a, b) => b.accession.localeCompare(a.accession));
    if (f.sort === "oldest") sorted.sort((a, b) => a.accession.localeCompare(b.accession));
    if (f.sort === "az") sorted.sort((a, b) => a.title.localeCompare(b.title));
    if (f.sort === "updated") sorted.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return sorted;
  }, [portfolios, f]);

  const hasFilters = f.q || f.tag || f.tech || f.type !== "all";

  function surprise() {
    const pool = filtered.length ? filtered : portfolios;
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    router.push(`/portfolio/${pick.slug}/`);
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative w-full sm:max-w-sm">
          <span className="sr-only">Search portfolios</span>
          <input
            type="search"
            value={f.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="search name, tech, tag…"
            className="w-full rounded-md border border-line bg-card px-3 py-2 font-mono text-sm text-ink placeholder:text-ink-soft focus:border-amber focus:outline-none"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 font-mono text-xs text-ink-soft">
            sort
            <select
              value={f.sort}
              onChange={(e) => update({ sort: e.target.value as Sort })}
              className="rounded-md border border-line bg-card px-2 py-1.5 font-mono text-xs text-ink"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          {allTech.length > 0 && (
            <label className="flex items-center gap-2 font-mono text-xs text-ink-soft">
              tech
              <select
                value={f.tech || ""}
                onChange={(e) => update({ tech: e.target.value || null })}
                className="max-w-[9rem] rounded-md border border-line bg-card px-2 py-1.5 font-mono text-xs text-ink"
              >
                <option value="">any</option>
                {allTech.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.value} ({t.count})
                  </option>
                ))}
              </select>
            </label>
          )}
          <button type="button" onClick={surprise} className="btn-secondary !px-3 !py-1.5 !text-xs">
            🎲 surprise me
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {TYPES.map((t) => (
          <Pill key={t} active={f.type === t} onClick={() => update({ type: t })}>
            {t === "all" ? "all types" : t}
          </Pill>
        ))}
        <span className="mx-1 h-4 w-px bg-line" aria-hidden="true" />
        {visibleTags.map((tag) => (
          <Pill key={tag.value} active={f.tag === tag.value} onClick={() => update({ tag: f.tag === tag.value ? null : tag.value })}>
            {tag.value} <span className="opacity-60">{tag.count}</span>
          </Pill>
        ))}
        {allTags.length > TAG_LIMIT && (
          <button type="button" onClick={() => setShowAllTags((v) => !v)} className="px-1 font-mono text-[11px] text-signal hover:underline">
            {showAllTags ? "fewer tags" : `+${allTags.length - TAG_LIMIT} more`}
          </button>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between font-mono text-xs text-ink-soft">
        <p aria-live="polite">
          {filtered.length} of {portfolios.length} portfolios
        </p>
        {hasFilters && (
          <button type="button" onClick={() => setF({ ...DEFAULTS, sort: f.sort })} className="text-signal hover:underline">
            clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="font-mono text-sm text-ink-soft">no portfolios match — try a different search or tag.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PortfolioCard key={p.slug} portfolio={p} />
          ))}
        </div>
      )}
    </div>
  );
}
