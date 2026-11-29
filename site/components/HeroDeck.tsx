import Link from "next/link";
import PortfolioVisual from "@/components/PortfolioVisual";
import type { PortfolioSummary as Portfolio } from "@/lib/types";

// The hero visual: the three newest folios, the latest one large. The kit's
// hero entrance (public/assets/motion) settles it once on load; nothing tilts or overlaps.

export default function HeroDeck({ portfolios }: { portfolios: Portfolio[] }) {
  const [lead, ...rest] = portfolios.slice(0, 3);
  if (!lead) return null;
  const cards = [lead, ...rest];

  return (
    <div className="grid grid-cols-2 gap-6">
      {cards.map((p, i) => (
        <Link
          key={p.slug}
          href={`/portfolio/${p.slug}/`}
          className={`group block ${i === 0 ? "col-span-2" : "hidden sm:block"}`}
          aria-label={`${p.title} by ${p.name}`}
        >
          <span className="block overflow-hidden rounded-lg border border-line bg-card transition-[border-color,box-shadow,transform] duration-hover ease-out group-hover:border-ink/25 group-hover:shadow-lift motion-safe:group-hover:-translate-y-0.5">
            <span className="block aspect-[16/10] overflow-hidden border-b border-line">
              <PortfolioVisual portfolio={p} eager zoomOnHover />
            </span>
            <span className="flex items-center justify-between gap-3 px-3 py-2.5">
              <span className="truncate text-micro font-medium text-ink">{i === 0 ? p.title : p.name}</span>
              <span className="shrink-0 font-mono text-micro text-ink-soft">No. {p.accession}</span>
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
