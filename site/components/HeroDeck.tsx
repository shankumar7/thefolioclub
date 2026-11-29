import Link from "next/link";
import PortfolioVisual from "@/components/PortfolioVisual";
import type { Portfolio } from "@/lib/types";

// The home page's one authored moment: five folios dealt out of a stack.
// Final positions per card (fanned, overlapping). The CSS keyframe in
// globals.css animates from the stacked origin to these values, once.
const LAYOUT = [
  { x: "-34%", y: "10%", r: "-9deg" },
  { x: "-17%", y: "2%", r: "-4deg" },
  { x: "0%", y: "-2%", r: "0deg" },
  { x: "17%", y: "3%", r: "4.5deg" },
  { x: "34%", y: "11%", r: "9deg" },
];

export default function HeroDeck({ portfolios }: { portfolios: Portfolio[] }) {
  const cards = portfolios.slice(0, 5);
  // Put the newest in the middle, on top.
  const order = [3, 1, 0, 2, 4].filter((i) => i < cards.length).map((i) => cards[i]);
  return (
    // --spread narrows the fan on small screens so the outer cards stay inside the margins.
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[560px] [--spread:0.58] sm:[--spread:0.8] lg:[--spread:1]">
      {order.map((p, i) => {
        const l = LAYOUT[i + Math.floor((5 - order.length) / 2)];
        return (
          <Link
            key={p.slug}
            href={`/portfolio/${p.slug}/`}
            className="deck-card group absolute left-[22%] top-[18%] block w-[56%] origin-bottom transition-[translate,box-shadow] duration-hover ease-out hover:z-20 motion-safe:hover:[translate:0_-10px] focus-visible:z-20"
            style={
              {
                "--x": l.x,
                "--y": l.y,
                "--r": l.r,
                "--i": i,
                zIndex: i === 2 ? 10 : 5 - Math.abs(2 - i),
              } as React.CSSProperties
            }
            aria-label={`${p.title} by ${p.name}`}
          >
            <span className="block overflow-hidden rounded-lg border border-line bg-card shadow-frame">
              <span className="block aspect-[16/10] overflow-hidden">
                <PortfolioVisual portfolio={p} eager />
              </span>
              {/* Only the top card carries a caption; the fanned cards behind it show their sites. */}
              {i === 2 && (
                <span className="flex items-center justify-between gap-2 border-t border-line px-3 py-2">
                  <span className="truncate text-micro font-medium text-ink">{p.name}</span>
                  <span className="font-mono text-micro text-ink-soft">No. {p.accession}</span>
                </span>
              )}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
