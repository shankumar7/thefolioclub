import Link from "next/link";
import { REPO_URL, BASE_PATH } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-content gap-6 px-4 py-10 text-sm text-ink-soft sm:grid-cols-[1fr_auto] sm:px-6">
        <div>
          <p className="font-display text-ink">
            thefolioclub<span className="text-amber">/</span>
          </p>
          <p className="mt-2 max-w-md">
            Site and tooling are MIT licensed. Every portfolio belongs to its author — check its
            license before reusing it, and credit the person who made it.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs sm:flex-col sm:text-right">
          <li><Link href="/gallery/" className="hover:text-signal">gallery</Link></li>
          <li><Link href="/submit/" className="hover:text-signal">add yours</Link></li>
          <li><a href={`${BASE_PATH}/api/portfolios.json`} className="hover:text-signal">json api</a></li>
          <li><a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-signal">source ↗</a></li>
        </ul>
      </div>
    </footer>
  );
}
