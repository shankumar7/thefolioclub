// The generated preview for a link-only portfolio without a screenshot:
// a filled-in index card. Header band, the coloured rule, then the site's
// address and the author's name written on two lines. The address is sized to
// fit the card (container query units), never cut off.

export default function LinkPoster({
  host,
  name,
  accession,
  size = "card",
  badge = "link",
}: {
  host: string;
  name: string;
  accession: string;
  size?: "card" | "large";
  /** The stamp in the corner: "link" for link-only, "source" for a build still to come. */
  badge?: string;
}) {
  const large = size === "large";
  const text = host || "website";
  const maxRem = large ? 4.5 : 2.5;
  // Familjen Grotesk averages ~0.52em per character; keep the line inside ~86% of the card.
  const fontSize = `min(${maxRem}rem, calc(165cqw / ${Math.max(text.length, 6)}))`;

  return (
    <div className="relative flex h-full w-full flex-col bg-card text-ink [container-type:inline-size]" aria-hidden="true">
      <div className={`flex items-center justify-between px-[7%] font-mono text-micro text-ink-soft ${large ? "h-14" : "h-10"}`}>
        <span>No. {accession}</span>
        <span className="rounded-sm border border-accent/50 px-1.5 py-px uppercase tracking-[0.08em] text-accent">{badge}</span>
      </div>
      <div className="h-px bg-accent/70" />
      <div className="mt-auto px-[7%] pb-[9%]">
        <p
          className="whitespace-nowrap border-b border-line pb-[0.18em] font-display font-medium leading-none tracking-[-0.03em]"
          style={{ fontSize }}
        >
          {text}
        </p>
        <p className={`truncate border-b border-line font-display text-ink-soft ${large ? "pb-2 pt-3 text-h2" : "pb-1.5 pt-2 text-title"}`}>
          {name}
        </p>
      </div>
    </div>
  );
}
