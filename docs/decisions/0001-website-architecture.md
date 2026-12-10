# 0001: Website Architecture

- Status: accepted
- Date: 2026-12-10

## Context

The project needs a showcase website in `./website/` deployable via GitHub Pages, styled with a dark Raycast-inspired command-surface aesthetic and Apple-grade spatial hierarchy, with dedicated screenshot slots and a Download APK button that fetches the latest release APK from GitHub Releases.

## Decision

1. Build `./website/` as a zero-dependency static site (`index.html`, `styles.css`, `app.js`, and `assets/`) so GitHub Pages serves it directly without a Node build step.
2. Fetch `https://api.github.com/repos/Aariso0/helper/releases/latest` on the client to resolve the first `.apk` asset's `browser_download_url`, release tag, and file size, falling back to `https://github.com/Aariso0/helper/releases/latest` if the API request fails or is rate-limited.
3. Provide five named screenshot slots under `website/screenshots/` (`01-today.png` through `05-pdf-excel-export.png`). When an image file is missing, the browser `error` event activates a styled placeholder frame inside the device mockup so the layout remains complete until screenshots are added.
4. Keep all source files in `website/` free of inline comments per project documentation rules; document the screenshot mapping in `docs/website-screenshots.md`.

## Alternatives considered

- Static site generator (Astro or Next.js): rejected to avoid unnecessary build dependencies and keep GitHub Pages deployment instant.
- Hardcoded release URL only: rejected because future `v*` tag releases would require manual HTML edits.

## Consequences

- Any push to `main` touching `website/**` can automatically deploy to GitHub Pages via `.github/workflows/pages.yml`.
- Dropping PNG screenshots with the documented filenames into `website/screenshots/` populates the device frames automatically without editing HTML.
