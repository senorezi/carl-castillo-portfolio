# Carl Castillo's portfolio

The static site at https://carlcastillo.dev, and `server/`, the shared base of the server that runs four projects (this, Past Discounts, Dividend Tracker, Job Tracker), each in its own repository.

Plans and results are in [docs/updates/](docs/updates/), one file per change. The overall plan, the separate sites plan, is private: it's in the `past-discounts` folder on the PC.

## Layout

- `web/`: Next.js 16 with `output: "export"`: no server features. Read [web/AGENTS.md](web/AGENTS.md) before writing web code. Project facts live only in `web/lib/projects.ts`, the owner's in `web/lib/profile.ts`, and links go through `web/lib/routes.ts`.
- `server/`: Caddy's main config, snippets, firewall, Postgres and swap. **It affects every site.** Read [server/README.md](server/README.md) first.
- `deploy/`, `scripts/deploy.sh`: this site's Caddy file and deploy.

## Tests

```powershell
cd web; npm test; npx tsc --noEmit; npm run lint; npm run build   # from a path starting with capital C:
```

## Rules

- Don't start, restart or probe the `web/` dev server. The user runs it.
- Every claim on the site must be true and checkable. When a project changes, update its steps, stack, diagram and status here.
- Don't add claims about Carl (experience, employers, skills) he hasn't given.
- The repository is public: no certificates, server address or résumé PDF. No license file (all rights reserved).
- For UI changes, use the Impeccable skill if it's installed, and read `PRODUCT.md` and `DESIGN.md`.
- Commit only when asked.
