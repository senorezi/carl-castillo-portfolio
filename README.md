# Carl Castillo's portfolio

The site at https://carlcastillo.dev, and the shared setup of the server that runs it and three other projects.

The home page is a map of that server: what feeds each project, when, and what runs where. Each project has a page with its problem, an architecture diagram, three key decisions and its stack.

**Status (2026-12-26):** built, not live yet. See [the brief and results](docs/updates/2026-12-26-portfolio-site-brief.md).

## How it works

```mermaid
flowchart LR
    G["GitHub"] -->|"scripts/deploy.sh:<br/>test, build, switch"| R["static files"]
    subgraph S["The server"]
        R --> C["Caddy"]
        C --> P["Past Discounts,<br/>Dividend Tracker,<br/>Job Tracker"]
    end
    V["visitors"] --> CF["Cloudflare"] --> C
```

- **No server code.** Next.js writes plain files at build time and Caddy serves them. There's nothing to keep running.
- **Facts are written once,** in [`web/lib/projects.ts`](web/lib/projects.ts). Tests check that a project that isn't live has no site link, and that every number in a diagram has its note.
- **The diagrams are page content,** drawn as SVG with links, so they work with a keyboard, on a phone, in dark mode and in print.

## Repository

| Folder | What |
|---|---|
| `web/` | The site: pages in `app/`, the map and diagrams in `components/`, content and links in `lib/` |
| `server/` | [The server's shared base](server/README.md): Caddy, the firewall, swap, log limits |
| `deploy/`, `scripts/` | This site's Caddy file and deploy script |
| `docs/updates/` | Plans and results, one file per change |

## Run it

Needs Node 22 or later. From `web/`:

```powershell
npm ci
npm test
npm run lint
npm run build    # writes the site to web/out/
```

---

Copyright © 2026 Carl Castillo. All rights reserved. The code is public to read; it isn't licensed for reuse.
