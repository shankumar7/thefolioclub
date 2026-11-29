import Link from "next/link";
import PortfolioVisual from "@/components/PortfolioVisual";
import type { Portfolio } from "@/lib/types";

// The hero visual: the three newest folios, the latest one large. On load the
// two smaller cards are dealt out from under the lead card (globals.css,
// .deck-card); at rest nothing tilts or overlaps.
const DEAL_FROM = [
  { fx: "0", fy: "0" },
  { fx: "50%", fy: "-110%" },
  { fx: "-50%", fy: "-110%" },
];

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
          className={`deck-card group block ${i === 0 ? "z-10 col-span-2" : "hidden sm:block"}`}
          style={{ "--i": i, "--fx": DEAL_FROM[i].fx, "--fy": DEAL_FROM[i].fy } as React.CSSProperties}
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
