# Dheeraj B Poojary — portfolio

A portfolio for a PostgreSQL database developer. Dark instrumentation palette,
monospace metadata labels, and a bespoke SVG schematic for each case study
instead of stock photography.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
bun run typecheck
bun test tests
```

## Where the content lives

- `src/data/site.ts` — every word on the site: profile, the four case studies,
  specialisms, skill groups with proficiency labels, experience, education.
- `src/app/pages/*` — Home, About and the case-study page.
- `src/app/visuals.tsx` — the four SVG schematics (`plan`, `pipeline`,
  `reconcile`, `hierarchy`). They carry no invented measurements.
- `public/resume.html` — a print-ready résumé. Browsers print it to PDF; the
  header reads the same facts as the site, so update both together.
- `public/images/portrait.webp` — the only photograph on the site.

## Before publishing

1. The email address and education dates are confirmed and recorded in
   `src/data/site.ts` — no placeholders remain.
2. Add a GitHub URL to `site.socials` once there is public work to show.
3. Replace the qualitative outcomes in each case study with measured numbers
   once you have them (the "What changed" list on each case-study page).

## Source

Mirrored to the private repository `Dheeraj-Poojary/portfolio`. `dist/` is
ignored: the deployed site comes from the Sites deploy, not from the repo.

## Deploy

Two hosts, two build commands, one source tree.

| Host | Build command | Output |
| --- | --- | --- |
| Freebuff Sites (current URL) | `bun run build` | `dist/client` assets + `dist/portfolio` Worker |
| Cloudflare Pages (custom domain) | `bun install --frozen-lockfile && bun run build:pages` | `dist/client`, static only |

Sites: `deploy.json` points at the build output; after `bun run build`, deploy
with the `sites_deploy` tool from this directory.

### Cloudflare Pages settings

- Framework preset: **None**
- Build command: `bun install --frozen-lockfile && bun run build:pages`
- Build output directory: `dist/client`
- Environment variables:
  - `SKIP_DEPENDENCY_INSTALL` = `true` — stops Pages running its own `npm install`
    first. Pages auto-detects `bun.lockb` only, and this repo has the newer
    text-format `bun.lock`, so without this it silently falls back to npm.
  - `BUN_VERSION` = `1.4.4` — pinned so the lockfile stays valid.

`public/_redirects` carries the client-side routes for Pages. It deliberately
avoids a `/*` catch-all, which would shadow `/resume`, `/images/*` and
`/assets/*` and break the resume link.

`/api/health` exists only in the Sites Worker. On Pages it is absent, and the
front end never calls it.
