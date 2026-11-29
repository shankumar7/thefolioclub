<!-- Adding or updating a portfolio? Fill in the checklist. Changing the site or tooling? Delete it and describe the change. -->

## Portfolio

**Folder:** `Collections/<your-username>-<short-name>/`
**Type:** static / prebuilt / external

- [ ] This PR only changes files inside my own folder
- [ ] The folder name starts with my GitHub username, and `slug` in `portfolio.json` matches it exactly
- [ ] I replaced `preview.png` with a real screenshot (`npm run screenshot -- Collections/<folder>`)
- [ ] `npm run validate -- Collections/<folder>` passes locally
- [ ] Asset paths are relative (`./style.css`, not `/style.css`)
- [ ] No `node_modules`, `.env`, secrets or build caches are committed
- [ ] This is my own work (or I have permission to share it)

**Anything reviewers should know?**

---
<sub>The **Validate portfolio** check comments on this PR automatically. If it fails, push a fix to this same branch — no need to open a new PR.</sub>
