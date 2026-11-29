import Link from "next/link";
import { REPO_URL } from "@/lib/config";
import ThemeToggle from "@/components/ThemeToggle";
import Icon from "@/components/Icon";
import Wordmark from "@/components/Wordmark";

const links = [
  { href: "/gallery/", label: "Gallery" },
  { href: "/contributors/", label: "Contributors" },
];

export default function Navbar() {
  return (
    <header className="nav fixed inset-x-0 top-0 z-30 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <a href="#main" className="btn-primary sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50">
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Wordmark />
        <nav aria-label="Main" className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden rounded-md px-3 py-2 text-small font-medium text-ink-soft transition-colors duration-hover hover:text-ink sm:inline-block"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="icon-btn max-sm:hidden" aria-label="Source on GitHub">
            <Icon name="github" size={18} />
          </a>
          <Link href="/submit/" className="btn-primary btn-sm ml-1 !h-11 !px-4 !text-small sm:ml-2">
            Add your portfolio
          </Link>
        </nav>
      </div>
    </header>
  );
}
