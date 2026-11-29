import Link from "next/link";

/** The Folio Club wordmark: a folder-tab mark and the name set in Newsreader. */
export default function Wordmark() {
  return (
    <Link href="/" className="group flex min-h-[44px] items-center gap-2.5 rounded-md" aria-label="The Folio Club, home">
      <svg width="22" height="18" viewBox="0 0 22 18" aria-hidden="true" className="text-ink">
        <path d="M1 3.5A1.5 1.5 0 0 1 2.5 2H8l2 2h9.5A1.5 1.5 0 0 1 21 5.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 1 15.5Z" fill="currentColor" />
        <path d="M2.5 2H8l2 2H2.5Z" className="fill-accent transition-transform duration-hover ease-out motion-safe:group-hover:-translate-y-px" />
      </svg>
      <span className="whitespace-nowrap font-display max-[359px]:sr-only text-[1.1rem] font-medium tracking-[-0.02em] text-ink sm:text-[1.2rem]">
        The Folio Club
      </span>
    </Link>
  );
}
