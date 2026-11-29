"use client";

import { useEffect, useRef, useState } from "react";

const DEVICES = [
  { id: "desktop", label: "desktop", width: 1280 },
  { id: "tablet", label: "tablet", width: 820 },
  { id: "mobile", label: "mobile", width: 390 },
] as const;

/**
 * Live, sandboxed preview of a portfolio with a device-width switcher.
 * The iframe never gets `allow-same-origin`, so contributor scripts run in an
 * opaque origin and can't touch the gallery page, its storage or cookies.
 */
export default function PreviewFrame({ src, title }: { src: string; title: string }) {
  const [device, setDevice] = useState<(typeof DEVICES)[number]["id"]>("desktop");
  const [key, setKey] = useState(0);
  const [scale, setScale] = useState(1);
  const wrap = useRef<HTMLDivElement>(null);
  const width = DEVICES.find((d) => d.id === device)!.width;
  const height = 640;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => setScale(Math.min(1, el.clientWidth / width));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E06C5B]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E3B341]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#5FB760]" />
        </div>
        <div className="flex items-center gap-1" role="group" aria-label="Preview width">
          {DEVICES.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDevice(d.id)}
              aria-pressed={device === d.id}
              className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
                device === d.id ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
              }`}
            >
              {d.label}
            </button>
          ))}
          <span className="mx-1 h-4 w-px bg-line" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setKey((k) => k + 1)}
            className="rounded px-2 py-0.5 font-mono text-[11px] text-ink-soft hover:text-ink"
            title="Reload preview"
          >
            ↻ reload
          </button>
          <a
            href={src}
            target="_blank"
            rel="noopener"
            className="rounded px-2 py-0.5 font-mono text-[11px] text-ink-soft hover:text-ink"
          >
            ⤢ full page
          </a>
        </div>
      </div>
      <div ref={wrap} className="flex justify-center bg-paper" style={{ height: height * scale }}>
        <iframe
          key={key}
          src={src}
          title={title}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="origin-top bg-white"
          style={{ width, height, transform: `scale(${scale})`, flex: "none" }}
        />
      </div>
    </div>
  );
}
