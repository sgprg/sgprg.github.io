# Sergey Goncharov

A personal biography, portfolio and printable CV focused on infrastructure architecture, AI platforms and technical product leadership.

**Website:** https://sgprg.github.io/

## Update the page

### From any browser

1. Open [Edit content on GitHub](https://github.com/sgprg/sgprg.github.io/edit/main/content/profile.json) while signed in to the owner account.
2. Change text in `content/profile.json`. Keep the surrounding quotes, commas and brackets.
3. Commit the change. [GitHub Actions](https://github.com/sgprg/sgprg.github.io/actions) validates it and publishes the new page and CV automatically.

### With the visual editor on your computer

Requires Node.js 22 or later. No dependencies, account keys or paid service required.

```sh
npm run edit
```

Open **http://127.0.0.1:4321/edit/**. Choose a section, edit fields, add or reorder entries, then **Save changes**. The preview updates and `content/profile.json` is saved. Your previous content is backed up in the ignored `.local/profile-backup.json` file. Unsaved edits remain only in the open editor; save before closing.

To put saved edits online:

```sh
npm run publish
```

This checks the destination, runs tests, builds, commits changes to the profile and portrait, and pushes to `main`. It requires GitHub Git authentication already configured. It refuses unrelated staged changes, uncommitted code changes, another branch, or remote commits you have not pulled. If a push fails, the local commit remains; correct authentication or pull the newer changes, then retry. The command reports the Actions URL; the site becomes live only after the deployment succeeds.

The visual editor runs **only on your computer**. There is no public write API, stored browser token or online admin password. Use the owner links in this README or the local editor to edit on GitHub; the public biography and CV do not expose editing or GitHub profile links.

## Content

- `content/profile.json` — all biography, experience, expertise, project, writing and contact content.
- `public/assets/sergey-goncharov.jpg` — portrait; replace this file to update the photo.
- `public/style.css` — layout, colors and typography.
- `public/theme.js` — the light / dark high-contrast switch and its local preference.
- `public/cv.css` and `public/cv.js` — the CV preview, print layout and export action.
- `scripts/build.mjs` — static biography and CV templates.
- `scripts/philosophy.mjs` — the three working-philosophy views, interview numbering and growth-stack layout.
- `editor/` and `scripts/server.mjs` — local visual editor, excluded from the deployed output.
- `docs/DESIGN.md` — design research and rationale.

The biography leads with career experience and specific contributions. The **Achievements** editor section maintains the selected contributions; **Current focus** maintains a compact list of independent initiative goals. The count updates automatically. Describe visions and goals without product names or repository links. Omit the children's play application. Keep any financial or adoption figures out until the underlying evidence has been reconciled. Text fields are plain text, not HTML or Markdown; publication and contact links use HTTPS.

In **A working philosophy**, **PM interviews** in the editor maintains the title, introduction, phases and steps; numbering follows their saved order automatically. **PM growth** maintains the title, introduction and layers, including each practice's explanation and practical tip. Keep layers in foundation-first order in the editor; the page displays the foundation at the bottom of the stack and opens it first. All three views use `content/profile.json` and remain readable without JavaScript or when printed.

The CV at `/cv/` is generated from the same content. It is a separate, always-light preview with a portrait and credentials sidebar, selected achievements and complete experience. Click **Print / Save as PDF**, select A4 at 100% scale, and turn off browser headers and footers. Print styling keeps entries together, removes preview controls and adds page numbers in browsers that support page margin boxes. The current profile exports to two A4 pages in Chrome; later content changes and browser settings can change the page count. The original private CVs and assessments are not part of this repository.

The biography starts in the light theme. The small sun/moon button in the header switches to a dark high-contrast palette. This choice is stored only in the visitor's browser as `sg-theme`; no account or tracking service is involved. If storage is unavailable, switching still works for the current page. Without JavaScript the site remains light and readable, and the inactive switch is hidden. The theme script loads before the stylesheet to apply a saved preference before painting. Printed output uses light colors regardless of the selected screen theme.

## Develop and verify

```sh
npm ci --ignore-scripts
npm test
npm run build
npm run dev
```

Preview at http://127.0.0.1:4321/. The server binds to loopback. Restart `npm run dev` after source edits to rebuild, or run `npm run build` and refresh the page. A built `dist/` directory works on any static host. There are no runtime dependencies, analytics, tracking pixels or third-party font requests.

GitHub Pages is configured to deploy using Actions. Only `dist/` is uploaded. Changes in `main` trigger validation and publication; pull requests validate without deployment. For a custom domain, configure it in repository Settings → Pages and update `siteUrl` before publishing; do not add a DNS record unless you control the domain.

## Repository access

GitHub rulesets restrict creation, updates and deletion of all branches and tags to the `sgprg` account (user ID `304836510`). No app, deploy key or collaborator has a bypass. A separate rule blocks deletion and force pushes to `main`, including by the owner. Normal owner commits and `npm run publish` continue to work.

- [Owner-only branch changes](https://github.com/sgprg/sgprg.github.io/rules/23870161)
- [Owner-only tag changes](https://github.com/sgprg/sgprg.github.io/rules/23870174)
- [Protect main history](https://github.com/sgprg/sgprg.github.io/rules/23870176)

All outside contributors require approval before their pull request workflows run. Workflow tokens have read-only repository access and cannot approve pull requests. The deployment job runs only for `sgprg` on this repository's `main` branch; the Pages environment also permits only `main`. These settings were verified on 23 September 2026; repository access rules are configured in GitHub Settings and are not applied by cloning this repository.

The repository remains public. Visitors can read or fork the code and propose pull requests, but cannot change this repository or its deployed site. Owner authentication remains required for publishing.

## Content and asset rights

Biography, portrait and original site material © Sergey Goncharov. This repository does not grant a general reuse license to the portrait, personal biography or original site source. Third-party Inter font files retain their SIL Open Font License; see `public/assets/INTER-LICENSE.txt` and [asset credits](docs/ASSETS.md).
