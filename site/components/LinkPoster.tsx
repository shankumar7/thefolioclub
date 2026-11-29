// The generated preview for a link-only portfolio without a screenshot:
// a library index card, typed with the site's address and the author's name.
// The address is sized to fit the card (container query units), never cut off.

export default function LinkPoster({
  host,
  name,
  accession,
  size = "card",
}: {
  host: string;
  name: string;
  accession: string;
  size?: "card" | "large";
}) {
  const large = size === "large";
  const text = host || "website";
  const maxRem = large ? 4.5 : 2.5;
  // Newsreader averages ~0.5em per character; keep the line inside ~86% of the card.
  const fontSize = `min(${maxRem}rem, calc(170cqw / ${Math.max(text.length, 6)}))`;
  const band = large ? "3.5rem" : "2.5rem";
  const rule = large ? "2rem" : "1.5rem";

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-card text-ink [container-type:inline-size]"
      style={{
        backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent calc(${rule} - 1px), rgb(var(--c-line) / 0.65) calc(${rule} - 1px), rgb(var(--c-line) / 0.65) ${rule})`,
        backgroundPosition: `0 ${band}`,
      }}
      aria-hidden="true"
    >
      {/* Header band, then the red rule under it, as on a real index card. */}
      <div className="flex items-center justify-between bg-card px-[7%] font-mono text-micro text-ink-soft" style={{ height: band }}>
        <span>No. {accession}</span>
        <span className="rounded-sm border border-accent/60 px-1.5 py-px uppercase tracking-[0.08em] text-accent">link</span>
      </div>
      <div className="h-px bg-accent/70" />
      <div className="absolute inset-x-[7%] bottom-[12%]">
        <p className="whitespace-nowrap font-display font-medium leading-none tracking-[-0.02em]" style={{ fontSize }}>
          {text}
        </p>
        <p className={`mt-2 truncate font-display italic text-ink-soft ${large ? "text-h2" : "text-title"}`}>{name}</p>
      </div>
    </div>
  );
}
