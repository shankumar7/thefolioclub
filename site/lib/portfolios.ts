import fs from "node:fs";
import path from "node:path";
import { CARD_FIELDS, type Portfolio, type PortfolioSummary } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "portfolios.json");

let cache: Portfolio[] | null = null;

/** Newest first. */
export function getAllPortfolios(): Portfolio[] {
  if (cache) return cache;
  if (!fs.existsSync(DATA_FILE)) return [];
  try {
    const list = JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) as Portfolio[];
    cache = [...list].sort((a, b) => b.accession.localeCompare(a.accession));
  } catch {
    cache = [];
  }
  return cache;
}

export function getPortfolioBySlug(slug: string): Portfolio | undefined {
  return getAllPortfolios().find((p) => p.slug === slug);
}

/** Neighbours in accession order, for prev/next navigation. */
export function getNeighbours(slug: string) {
  const ordered = [...getAllPortfolios()].sort((a, b) => a.accession.localeCompare(b.accession));
  const i = ordered.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? ordered[i - 1] : undefined,
    next: i >= 0 && i < ordered.length - 1 ? ordered[i + 1] : undefined,
  };
}

export function getRelated(p: Portfolio, limit = 3): Portfolio[] {
  return getAllPortfolios()
    .filter((o) => o.slug !== p.slug && Boolean(o.preset) === Boolean(p.preset) && Boolean(o.listed) === Boolean(p.listed))
    .map((o) => ({
      o,
      score:
        o.tags.filter((t) => p.tags.includes(t)).length * 2 +
        o.tech.filter((t) => p.tech.includes(t)).length +
        (o.category === p.category ? 1 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.o);
}

export function countBy(values: string[]): { value: string; count: number }[] {
  const map = new Map<string, number>();
  for (const v of values) map.set(v, (map.get(v) || 0) + 1);
  return [...map.entries()]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
}

export interface Contributor {
  author: string;
  name: string;
  github: string;
  avatarUrl: string | null;
  portfolios: Portfolio[];
}

/** Card data only: drops the per-file listing the gallery never shows. */
export function toSummary(p: Portfolio): PortfolioSummary {
  return Object.fromEntries(CARD_FIELDS.map((k) => [k, p[k]])) as PortfolioSummary;
}

export const isPreset = (p: Pick<Portfolio, "preset">) => Boolean(p.preset);

/** Portfolios people submitted themselves (presets and imported listings left out). */
export function getPeoplePortfolios(): Portfolio[] {
  return getAllPortfolios().filter((p) => !p.preset && !p.listed);
}

/** The same layout in other styles, and the same style in other layouts. */
export function getPresetSiblings(p: Portfolio) {
  if (!p.preset) return { sameLayout: [], sameStyle: [] };
  const all = getAllPortfolios().filter((o) => o.preset);
  const byName = (a: Portfolio, b: Portfolio) => a.slug.localeCompare(b.slug);
  return {
    sameLayout: all.filter((o) => o.preset!.layout === p.preset!.layout).sort(byName),
    sameStyle: all.filter((o) => o.preset!.style === p.preset!.style).sort(byName),
  };
}

export function getContributors(): Contributor[] {
  const map = new Map<string, Contributor>();
  for (const p of getPeoplePortfolios()) {
    const key = p.author || p.name;
    const c = map.get(key) || { author: p.author, name: p.name, github: p.github, avatarUrl: p.avatarUrl, portfolios: [] };
    c.portfolios.push(p);
    map.set(key, c);
  }
  return [...map.values()].sort((a, b) => b.portfolios.length - a.portfolios.length || a.name.localeCompare(b.name));
}

export function getStats() {
  const all = getPeoplePortfolios();
  return {
    presets: getAllPortfolios().filter((p) => p.preset).length,
    listed: getAllPortfolios().filter((p) => p.listed).length,
    portfolios: all.length,
    contributors: new Set(all.map((p) => p.author || p.name)).size,
    technologies: new Set(all.flatMap((p) => p.tech.map((t) => t.toLowerCase()))).size,
    live: all.filter((p) => p.embeddable).length,
  };
}
