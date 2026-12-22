# vbtzxh — interactive profile & resume

This repo is **Vsak Tech's GitHub profile README** plus a standalone interactive resume site.

## What's here

| Path | Purpose |
| --- | --- |
| \`README.md\` | GitHub profile card — animated SVG banners, click-to-expand panels, project links |
| \`assets/*.svg\` | Self-contained animated SVGs (CSS keyframes + SMIL). GitHub allows animation inside SVGs shown via img tags, even though it strips style / script from Markdown |
| \`index.html\`, \`styles.css\`, \`app.js\` | Full interactive resume web app (GitHub Pages ready) |
| \`.nojekyll\` | Tells GitHub Pages to serve files as-is |

## Activate the live site

1. Open **Settings → Pages** on this repository.
2. Under **Build and deployment**, set **Source: Deploy from a branch**.
3. Choose **main** and **/ (root)**, then **Save**.
4. Your site will appear at \`https://vsaktech.github.io/VsakTech/\` — already linked from the profile README.

## Customize

- Edit the copy in \`README.md\` and \`index.html\` (name, bio, links, contact).
- Adjust project data in \`app.js\` → \`PROJECTS\` array; the terminal and project cards share it.
- Change the accent palette in \`styles.css\` → \`:root\` variables.

## Keyboard shortcuts (interactive site)

- \`/\` — focus terminal
- \`T\` — toggle light/dark theme
- \`Esc\` — close modal / terminal blur
- Konami code (↑ ↑ ↓ ↓ ← → ← → B A) — surprise

MIT © Vsak Tech
