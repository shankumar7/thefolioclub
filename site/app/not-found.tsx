import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-content px-6 py-24 text-center">
      <p className="font-mono text-sm text-amber">404 — no such folder</p>
      <h1 className="mt-2 font-display text-2xl font-medium text-ink">Nothing lives at that path.</h1>
      <p className="mt-2 text-sm text-ink-soft">It may have been renamed, or never existed.</p>
      <Link href="/gallery/" className="btn-primary mt-6">
        Back to the gallery
      </Link>
    </div>
  );
}
