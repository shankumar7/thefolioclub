# Portfolio template

> Easiest path: run `npm run new` from the repo root. It copies this folder,
> names it correctly, and fills in `portfolio.json` for you.

Doing it by hand instead:

1. Copy this whole folder to `Collections/<your-github-username>-<short-name>/`
   (e.g. `Collections/janedoe-minimal/`). The username prefix is required: it's
   what guarantees your folder never clashes with anybody else's.
2. Edit `portfolio.json`. `slug` must equal the folder name exactly.
3. Replace `index.html` / `style.css` / `script.js` with your portfolio —
   or follow the `prebuilt` (commit `dist/`) or `external` (just a link) path
   in [CONTRIBUTING.md](../../CONTRIBUTING.md).
4. Replace `preview.png` with a real 1200×750 screenshot
   (`npm run screenshot -- Collections/<your-folder>` does it for you).
5. Delete this README, run `npm run validate -- Collections/<your-folder>`,
   and open a pull request that only touches your folder.

Use **relative** paths for your assets (`./style.css`, not `/style.css`) —
the gallery serves your folder from a sub-path.
