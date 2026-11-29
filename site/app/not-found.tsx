import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-content px-4 py-32 text-center sm:px-8">
      <h1 className="font-display text-h1 text-ink">This drawer is empty.</h1>
      <p className="mx-auto mt-3 max-w-md text-ink-soft">
        Nothing is filed at this address. The portfolio may have been renamed or removed.
      </p>
      <Link href="/gallery/" className="btn-primary mt-8">
        Back to the gallery
      </Link>
    </div>
  );
}
