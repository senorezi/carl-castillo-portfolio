# Design brief: the portfolio site

Status (2026-12-26): **live at https://carlcastillo.dev since 2026-12-26.** The email address and résumé follow later. See [Results](#results). This covers the home page and the three project pages. Product facts are in [PRODUCT.md](../../PRODUCT.md).

## 1. Job and audience

An engineer who is about to interview Carl for a systems or cloud role opens the site from a résumé or GitHub, with a few minutes and other candidates open. They want to know: can this person design a system, explain why, and keep it running?

**Success:** they can describe one system and one decision behind it, and they open a live site or a repository. A recruiter still understands the first line of every project.

## 2. The idea

**The home page is a map of the real server.** Outside sources feed in from the left at their daily times, visitors come in through Cloudflare, and the three projects sit inside one server as rows you can open. The category default is a headline over a row of project cards; this shows the thing itself instead.

It is also true, and checkable: the code that sets up that server is in this repository.

**Look:** the same quiet gray system as Past Discounts ("The Price Ledger"): the device's own font, thin lines, light and dark. The diagrams are the only drawing on the site, in neutrals. Blue appears only as the focus ring. Links are dark underlined text, because that blue is too faint for small text.

## 3. Home page

```
Carl Castillo
Sr Systems/Cloud Engineer
Three systems I design, build and run on one server.

                    visitors
                       |
                   Cloudflare
                       |
              +--- one server ----------------------------------+
              |      Caddy                                      |
 Gmail        |  +-------------------------------------------+  |
   6:00 AM ---+->| Past Discounts                       live |  |
              |  | How often each store runs a sale          |  |
              |  | Python · SQLite · Next.js                 |  |
 Market data  |  +-------------------------------------------+  |
   7:00 AM ---+->| Dividend Tracker                     live |  |
              |  | What each holding pays next, and when     |  |
              |  | Next.js · SQLite · Google sign-in         |  |
 Career sites |  +- - - - - - - - - - - - - - - - - - - - - -+  |
   7:30 AM - -+->: Job Tracker                   being built :  |
              |  : Which jobs appeared or closed today       :  |
              |  : Python · Postgres · Next.js               :  |
              |  +- - - - - - - - - - - - - - - - - - - - - -+  |
              +-------------------------------------------------+
               How the server is set up

GitHub    Email    Résumé
© 2026 Carl Castillo. All rights reserved.
```

- **The map is the page.** On a laptop, all of it fits on the first screen.
- **Each project is one link** to its page. Hovering or focusing it tints the row and darkens its incoming line, so you see what feeds it.
- **"Being built" is written in words**; the dashed outline only repeats it.
- **"How the server is set up"** links to `server/` in this repository.
- **On a phone** the map becomes one column: visitors and Cloudflare on top, then the server box, with each project's source and time as a line above its row. Nothing scrolls sideways.
- **Times are schedules, not live status.** The site is static, so it never claims "last run succeeded".

## 4. Project pages

The same order on all three:

1. **Name, status and one line** on what it does, then **Visit the site** and **View the code**.
2. **The problem**, in two or three sentences.
3. **The architecture diagram** with numbered steps, and the steps as short notes beside it (below it on a phone).
4. **Three key decisions**: what was chosen, what was turned down, and why. Each links to its decision record.
5. **The stack**, one line per part.
6. **The next project**, so the page ends with somewhere to go.

**Numbered steps:** pointing at a step highlights it in the diagram and in the notes. Each number in the diagram is a link to its note, so the keyboard and touch work too. The notes tell the whole story on their own, which makes them the diagram's text version.

### Content, first draft

| | Past Discounts | Dividend Tracker | Job Tracker |
|---|---|---|---|
| **Problem** | "30% off" means little without knowing how often a store offers it. Deal sites show today's sale, not the history. | A brokerage shows what a holding is worth, not plainly what it pays next and when. | A careers page shows today's openings, not what appeared or closed since yesterday. |
| **Step 1** | A timer starts the run at 6:00 AM Eastern | A timer asks the website to refresh at 7:00 AM Eastern; that address is closed from outside | A timer creates one run per company at 7:30 AM Eastern |
| **Step 2** | New promotional emails are read from Gmail, read-only | Two API calls fetch all prices and dividends, however many holdings there are | **Extract** fetches every page of the job list |
| **Step 3** | Fixed rules find the discounts | Results are saved in one transaction | **Transform** parses the jobs and checks the count against the source's own total |
| **Step 4** | Full emails go to a private database only the scraper can read | Page views read the database, never the API | **Load** compares with the last good run: what's new, what's gone |
| **Step 5** | Personal details are removed and the public database is rebuilt | The owner signs in with Google; everyone else sees a sample portfolio | A failure retries after 1, 5 and 25 minutes, then waits for a person |
| **Step 6** | The website reads only the public database | | The website shows changes, jobs and the pipeline itself (being built) |
| **Decision 1** | Two databases, so the website can't leak what it can't read | Fetch once a day, not on page load | The work queue lives in Postgres, not a message broker |
| **Decision 2** | Fixed rules instead of a language model | Every price in one call, instead of one call per ticker | Whole lists are fetched once; searches are filters, so users never cause a request |
| **Decision 3** | SQLite instead of Postgres: one writer, once a day | A hand-written sign-in for one owner, instead of a beta library | Parsers are code, companies are data: adding one on a known platform is a row |

Past Discounts choosing SQLite and Job Tracker choosing Postgres is the best comparison on the site, so each page links to the other's decision.

## 5. States

- **Not live:** the status says "being built" and there's no "Visit the site". Job Tracker starts this way.
- **Code not public:** no "View the code" and no links to decision records. Past Discounts starts this way, because its repository is private until phase 5 of the separate sites plan.
- **Address not final:** Dividend Tracker links to its current address on pastdiscounts.com until it moves. (Moved 2026-12-26: the link is now https://dividends.carlcastillo.dev.)
- **No résumé file yet:** the link isn't shown.
- **Page not found:** one line and a link to the map.
- **Range:** three projects now. The map holds up to five rows before the layout needs another look.

## 6. Boundaries

**In:** the home page, three project pages, the not-found page, light and dark, phone to wide desktop, a readable printout of project pages, WCAG 2.2 AA.

**Out:** an About section, a skills list, a photo, a contact form, analytics, cookies, a blog, screenshots (the live sites are one click away, and pictures go stale), diagram animation, live status.

**It would be wrong if** the home page needed scrolling to understand on a laptop, a diagram showed something the code doesn't do, or an unfinished project looked finished.

**Untouched:** the three projects' own sites, and `server/`.

## 7. Build notes

- Next.js static export, served by Caddy, as already decided.
- Home map: real page text and links, with lines drawn around them, so it needs no separate description. Project diagrams: one hand-written SVG component each.
- Project facts live in one typed file. The status and the links come from it, so tests can check that a project that isn't live has no site link.
- The address is `carlcastillo.dev`, kept in one setting.
- **The résumé stays out of Git.** This repository is public and its history is permanent, so an old version could never be fully removed. The PDF is copied to the server and Caddy serves it at `/resume.pdf`.

## 8. Needed from Carl

Before building (approved 2026-12-26 as written):
1. **The line under the title:** "Three systems I design, build and run on one server." Job Tracker isn't on the server yet; the map says so.
2. **The one-line descriptions** on the map and the draft table above: correct anything that isn't how you'd say it in an interview.

Before going live:
3. **The email address** to publish.
4. **The résumé PDF**, without a phone number or home address.

## Results

Built 2026-12-26, in `web/`, with `deploy/`, `scripts/deploy.sh`, CI, `README.md`, `CLAUDE.md` and `DESIGN.md`.

**Different from the brief:**
- The highlight on a step needs no script: it's CSS (`:has()`), and a number in the diagram is a plain link to its note.
- On a phone, a source sits just above its row inside the server's outline, because there's no room beside it.
- Job Tracker's diagram outlines the server, timer and website with dashes, and a caption says dashed parts aren't running yet.
- The email address and résumé are empty in `web/lib/profile.ts`, so those links aren't shown.

**Checks:**

| Check | Result |
|---|---|
| Tests (content and links first, then pages) | 20 passed |
| Lint, type check, static build | Clean; 4 pages, the not-found page and a sitemap |
| `deploy/carl-castillo-portfolio.caddy`, run locally over http with the built files | Pages 200, unknown address 404 with the site's own page, hashed files cached for a year |
| Looked at in 320, 390, 800, 1280 and 1440 px, light and dark, plus print | The home map fits one 1440 × 900 screen; nothing scrolls sideways |
| Impeccable's detector | No findings |
| `scripts/deploy.sh` | ShellCheck clean; first run on the server took 1 min 40 s |

The design review was done by the author of the pages, not by a separate reviewer.

**Live 2026-12-26, 11:41 AM Eastern** (`c51c952`), with `scripts/deploy.sh` and then `caddy-install.sh`. Checked from outside:
- all four pages answer 200; an unknown address, `/.git/config` and `/releases` answer 404;
- `www` and `http://` redirect to `https://carlcastillo.dev`;
- the security headers are sent, and hashed files are cached for a year;
- CI passed, and Caddy logged no warnings;
- pastdiscounts.com answers exactly as before.

**Job Tracker shown as live, 2026-12-26 (evening):** its website launched, so its page has the status `live`, a link to https://jobs.carlcastillo.dev and no dashed lines.

**Shorter project pages, 2026-12-30:** "The problem" and "Key decisions" were removed. See [the plan](2026-12-30-remove-problem-and-decisions-plan.md).
