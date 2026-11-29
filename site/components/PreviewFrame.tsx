"use client";

import { useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "@/components/Icon";

const DEVICES: { id: string; label: string; icon: IconName; width: number }[] = [
  { id: "desktop", label: "Desktop", icon: "desktop", width: 1280 },
  { id: "tablet", label: "Tablet", icon: "tablet", width: 820 },
  { id: "mobile", label: "Phone", icon: "phone", width: 390 },
];
const HEIGHT = 680;

/**
 * Live, sandboxed preview with a device-width switcher. The iframe never
 * gets `allow-same-origin`, so contributor scripts run in an opaque origin and
 * can't reach the gallery page, its storage or cookies.
 */
export default function PreviewFrame({ src, title }: { src: string; title: string }) {
  const [device, setDevice] = useState("desktop");
  const [reloadKey, setReloadKey] = useState(0);
  const [scale, setScale] = useState(1);
  const wrap = useRef<HTMLDivElement>(null);
  const width = DEVICES.find((d) => d.id === device)!.width;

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
    <div className="overflow-hidden rounded-lg border border-line bg-card shadow-frame">
      <div className="flex h-12 items-center justify-between gap-2 border-b border-line px-2">
        <div className="flex items-center rounded-md bg-sunk p-0.5" role="group" aria-label="Preview width">
          {DEVICES.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDevice(d.id)}
              aria-pressed={device === d.id}
              aria-label={d.label}
              title={d.label}
              className={`inline-flex h-8 w-9 items-center justify-center rounded-[6px] transition-[background-color,color,box-shadow] duration-state ease-out ${
                device === d.id ? "bg-card text-ink shadow-[0_1px_2px_rgb(var(--c-ink)/0.12)]" : "text-ink-soft hover:text-ink"
              }`}
            >
              <Icon name={d.icon} size={16} />
            </button>
          ))}
        </div>
        <span className="hidden font-mono text-micro text-ink-soft sm:block">{width}px</span>
        <div className="flex items-center">
          <button type="button" onClick={() => setReloadKey((k) => k + 1)} className="icon-btn !h-9 !w-9" aria-label="Reload preview" title="Reload">
            <Icon name="refresh" size={16} />
          </button>
          <a href={src} target="_blank" rel="noopener" className="icon-btn !h-9 !w-9" aria-label="Open the full page in a new tab" title="Full page">
            <Icon name="expand" size={16} />
          </a>
        </div>
      </div>
      <div ref={wrap} className="flex justify-center bg-sunk" style={{ height: HEIGHT * scale }}>
        <iframe
          key={reloadKey}
          src={src}
          title={title}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="origin-top bg-white transition-[width] duration-state ease-out"
          style={{ width, height: HEIGHT, transform: `scale(${scale})`, flex: "none" }}
        />
      </div>
    </div>
  );
}
