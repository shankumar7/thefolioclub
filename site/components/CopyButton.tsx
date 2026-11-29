"use client";

import { useState } from "react";

export default function CopyButton({
  text,
  label = "copy",
  variant = "light",
}: {
  text: string;
  label?: string;
  variant?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  const styles =
    variant === "dark"
      ? "border-white/15 text-terminal-dim hover:text-terminal-text"
      : "border-line bg-card text-ink-soft hover:border-amber hover:text-ink";

  return (
    <button
      type="button"
      onClick={copy}
      className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors ${styles}`}
      aria-live="polite"
    >
      {copied ? "copied ✓" : label}
    </button>
  );
}
