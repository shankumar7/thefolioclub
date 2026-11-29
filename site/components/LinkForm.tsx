"use client";

import { useMemo, useState } from "react";
import Icon from "@/components/Icon";
import LinkPoster from "@/components/LinkPoster";
import { COLLECTIONS_DIR, DEFAULT_BRANCH, REPO_URL } from "@/lib/config";

const CATEGORIES = ["developer", "designer", "student", "creative", "data", "other"] as const;

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function hostOf(url: string) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" ? u.hostname.replace(/^www\./, "") : "";
  } catch {
    return "";
  }
}

/**
 * Link-only submission without leaving the browser: builds portfolio.json and
 * opens GitHub's "new file" page pre-filled at Collections/<user>-site/.
 * GitHub forks the repo for the visitor and offers to open the pull request.
 * Nothing is sent anywhere by this page itself.
 */
export default function LinkForm() {
  const [v, setV] = useState({
    username: "",
    url: "",
    name: "",
    title: "",
    description: "",
    category: "developer" as (typeof CATEGORIES)[number],
  });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((prev) => ({ ...prev, [k]: e.target.value }));

  const user = slugify(v.username.replace(/^@/, ""));
  const host = hostOf(v.url.trim());
  const short = (() => {
    const fromHost = slugify(host.replace(/\.[a-z]+$/, ""));
    return fromHost && fromHost !== user ? fromHost : "site";
  })();
  const slug = user ? `${user}-${short}`.slice(0, 60).replace(/-+$/, "") : "";

  const errors = {
    username: !user ? "Enter your GitHub username." : "",
    url: !host ? "Enter the full https:// address of your site." : "",
    name: !v.name.trim() ? "Enter the name to show on your card." : "",
    description: !v.description.trim()
      ? "Add one sentence about you or the site."
      : v.description.length > 200
        ? `Keep it under 200 characters (now ${v.description.length}).`
        : "",
  };
  const valid = Object.values(errors).every((e) => !e);

  const json = useMemo(
    () =>
      JSON.stringify(
        {
          name: v.name.trim() || "Your Name",
          title: v.title.trim() || (v.name.trim() ? `${v.name.trim()}'s portfolio` : "Portfolio"),
          slug: slug || "your-username-site",
          type: "external",
          category: v.category,
          description: v.description.trim(),
          github: `https://github.com/${user || "your-username"}`,
          demo_url: v.url.trim(),
        },
        null,
        2
      ) + "\n",
    [v, slug, user]
  );

  const githubUrl = `${REPO_URL}/new/${DEFAULT_BRANCH}?filename=${encodeURIComponent(
    `${COLLECTIONS_DIR}/${slug}/portfolio.json`
  )}&value=${encodeURIComponent(json)}`;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (valid) window.open(githubUrl, "_blank", "noopener,noreferrer");
  }

  const err = (k: keyof typeof errors) =>
    touched && errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-micro text-accent">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof typeof errors) =>
    touched && errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {};

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="lf-url" className="label">
            Website address
          </label>
          <input id="lf-url" type="url" inputMode="url" value={v.url} onChange={set("url")} placeholder="https://janedoe.dev" className="field mt-1.5" {...aria("url")} />
          {err("url")}
        </div>
        <div>
          <label htmlFor="lf-user" className="label">
            GitHub username
          </label>
          <input id="lf-user" value={v.username} onChange={set("username")} placeholder="janedoe" autoComplete="username" spellCheck={false} className="field mt-1.5" {...aria("username")} />
          {err("username")}
        </div>
        <div>
          <label htmlFor="lf-name" className="label">
            Name on the card
          </label>
          <input id="lf-name" value={v.name} onChange={set("name")} placeholder="Jane Doe" autoComplete="name" className="field mt-1.5" {...aria("name")} />
          {err("name")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="lf-title" className="label">
            Title <span className="font-normal">(optional)</span>
          </label>
          <input id="lf-title" value={v.title} onChange={set("title")} placeholder="Product designer in Lisbon" maxLength={80} className="field mt-1.5" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="lf-desc" className="label">
            One sentence about you or the site
          </label>
          <textarea
            id="lf-desc"
            value={v.description}
            onChange={set("description")}
            rows={2}
            placeholder="I design calm interfaces for developer tools."
            className="field mt-1.5 h-auto py-2"
            {...aria("description")}
          />
          <div className="flex justify-between">
            {err("description") || <span />}
            <span className={`mt-1.5 font-mono text-micro ${v.description.length > 200 ? "text-accent" : "text-ink-soft"}`}>
              {v.description.length}/200
            </span>
          </div>
        </div>
        <div>
          <label htmlFor="lf-cat" className="label">
            Category
          </label>
          <select id="lf-cat" value={v.category} onChange={set("category")} className="field mt-1.5">
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c[0].toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <button type="submit" className="btn-primary w-full">
            Open the pull request on GitHub
            <Icon name="arrow-up-right" size={16} />
          </button>
        </div>
        <p className="text-micro text-ink-soft sm:col-span-2">
          GitHub opens with your file filled in. Press <span className="font-medium text-ink">Commit changes</span>, then{" "}
          <span className="font-medium text-ink">Create pull request</span>. GitHub makes the fork for you. This page sends nothing anywhere.
        </p>
      </div>

      <div className="min-w-0">
        <p className="label">Your card</p>
        <div className="mt-1.5 overflow-hidden rounded-lg border border-line">
          <div className="aspect-[16/10]">
            <LinkPoster host={host || "your-site.dev"} name={v.name.trim() || "Your name"} accession="new" />
          </div>
        </div>
        <p className="label mt-5">
          <span className="font-mono">
            {COLLECTIONS_DIR}/{slug || "<username>-site"}/portfolio.json
          </span>
        </p>
        <pre className="mt-1.5 max-h-56 overflow-auto rounded-lg bg-terminal px-4 py-3 font-mono text-[12.5px] leading-relaxed text-terminal-text">{json}</pre>
      </div>
    </form>
  );
}
