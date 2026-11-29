"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";

/** Inline script for <head>: applies the saved/system theme before first paint. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('folio-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  const [toggled, setToggled] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("folio-theme", next ? "dark" : "light");
    } catch {
      /* storage blocked: the theme still applies for this visit */
    }
    setDark(next);
    setToggled(true);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="icon-btn"
      aria-label={dark ? "Use light theme" : "Use dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
    >
      <span key={dark ? "sun" : "moon"} className={toggled ? "icon-in inline-flex" : "inline-flex"}>
        <Icon name={dark ? "sun" : "moon"} size={18} />
      </span>
    </button>
  );
}
