import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
  /** Set for data (a folder slug); page names stay in the text face. */
  mono?: boolean;
}

export default function Breadcrumb({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="overflow-x-auto whitespace-nowrap text-small text-ink-soft">
      <ol className="flex items-center gap-2">
        {trail.map((crumb, i) => (
          <li key={i} className="flex items-center gap-2">
            {crumb.href ? (
              <Link href={crumb.href} className="transition-colors duration-hover hover:text-ink">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className={crumb.mono ? "font-mono text-micro text-ink" : "text-ink"}>
                {crumb.label}
              </span>
            )}
            {i < trail.length - 1 && <span className="text-ink-faint" aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
