"use client";

import { useState } from "react";
import Icon from "@/components/Icon";

export default function CopyButton({ text, label = "Copy", tone = "light" }: { text: string; label?: string; tone?: "light" | "dark" }) {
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
    window.setTimeout(() => setCopied(false), 1600);
  }

  const toneClass =
    tone === "dark" ? "text-terminal-dim hover:bg-white/10 hover:text-terminal-text" : "text-ink-soft hover:bg-sunk hover:text-ink";

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex h-7 items-center gap-1.5 rounded-sm px-2 text-micro font-medium transition-[background-color,color,transform] duration-hover ease-out motion-safe:active:scale-[0.95] ${toneClass}`}
    >
      <span key={copied ? "y" : "n"} className="icon-in inline-flex">
        <Icon name={copied ? "check" : "copy"} size={13} />
      </span>
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}
