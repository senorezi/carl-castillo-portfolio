# Status: Portfolio

**As of 2026-12-26, evening.** A starting point for a new chat. The code, `git log` and the manual win if they disagree with this file.

## This project

The static site at https://carlcastillo.dev: a home page and one page per project, with its diagram and stack. This repository also holds `server/`, the base every site on the server shares.

| | |
|---|---|
| Live version | GitHub's `main` |
| How it runs | Files served by Caddy. No server process or database. |
| Brief and results | [updates/2026-12-26-portfolio-site-brief.md](updates/2026-12-26-portfolio-site-brief.md) |

## Next steps

**1. Contact links.** `web/lib/profile.ts` has `email: null` and `resume: null`, so neither is shown. The owner will choose the email address and give the résumé PDF later. The PDF is copied to the server, never committed.

**2. Past Discounts' code is public** since 2026-12-30, in a new repository without the older commits. Its page has "View the code".

## Good to know

- Changes in `server/` affect all four sites. Read `server/README.md` first. `caddy-install.sh` checks the whole configuration before replacing it.
- The certificate covers `carlcastillo.dev` and `*.carlcastillo.dev`, until 2041.
- Access logs rotate daily and are deleted 7 days later, since 2026-12-27 (`52a253b`).
- "About me" stays at name, title and one line. A longer home page was removed in December as too much.

## All four apps

One owner, one server, four repositories in sibling folders. The overall plan is `docs/updates/2026-12-25-separate-sites-plan.md` in `past-discounts`.

| App | Folder and repository | Address | State on 2026-12-26 |
|---|---|---|---|
| Past Discounts | `past-discounts` (public) | https://pastdiscounts.carlcastillo.dev | Live, at the root. `pastdiscounts.com` redirects there. |
| Portfolio | `carl-castillo-portfolio` (public) | https://carlcastillo.dev | Live. Links to the other three. |
| Dividend Tracker | `dividend-tracker` (public) | https://dividends.carlcastillo.dev | Live. The owner checked signing in and saving. |
| Job Tracker | `job-tracker` (public) | https://jobs.carlcastillo.dev | Live, following Airbnb. |

**Order of what's left**
1. Past Discounts: clean up the server after the old calculator, from 2026-12-27.
2. Job Tracker: accounts (phase 5), then the owner's admin (phase 6).
3. Past Discounts: publish a clean repository, then the server rename.

**Daily jobs on the server (Eastern).** Don't deploy or restart during them: 3:30 AM Past Discounts backup, 3:40 Dividend Tracker backup, 3:50 Job Tracker backup, 6:00 Past Discounts email run, 7:00 Dividend Tracker prices, 7:30 Job Tracker collecting, 9:30 Job Tracker check.

**First timed runs to confirm:** Dividend Tracker's backup and prices, and Job Tracker's backup, collecting and check, all on 2026-12-27.

**Waiting on the owner, no hurry:** a Cloudflare cache rule for `/api/` on `jobs.carlcastillo.dev`, a contact email and a résumé PDF for the portfolio (the PDF never goes in Git), confirming Cloudflare's SSL mode is Full (strict) for `carlcastillo.dev`, and optional healthchecks.io addresses for failure emails.

## Working rules

- Read `CLAUDE.md` first, then the manual it points to.
- Ask before committing, pushing or changing anything on the live server. A yes covers what was asked, not the next step.
- The owner runs the dev servers. Don't start, restart or probe them.
- The server is reached with `ssh discount-tracker`. It holds the main copy of all data.
- Never print or commit secrets, `.env` files, databases or certificates. Public repositories also never contain the server's address or a personal email, and have no license file.
- Run web commands from a path that starts with a capital `C:`, or vitest fails with "Cannot read properties of undefined (reading 'config')".
- The Impeccable design skill is installed only in `past-discounts/.claude/skills/impeccable`. From another project, use it from there.
- Write to the owner in plain language. Projects here are showcase pieces for enterprise skills, but text about the owner stays at name, title and one line.
