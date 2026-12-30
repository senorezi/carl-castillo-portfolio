# Plan: remove "The problem" and "Key decisions" from the project pages

Status (2026-12-30):

| Phase | Status |
|---|---|
| 1 (Remove both sections) | **Built 2026-12-30.** Not committed or deployed yet. |

## Goal

Each project page gets shorter and opens on its diagram.

| | Before | After |
|---|---|---|
| Order of the page | Name and links, The problem, How it works, Key decisions, Built with, Next project | Name and links, How it works, Built with, Next project |
| Links to decision records | One per decision on Dividend Tracker and Job Tracker | None. They're still reachable from each repository's README, through "View the code". |
| Description shown in search results | "… The problem, the architecture and the key decisions." | "… How it works, step by step, and what it's built with." |

The home page doesn't change. It never showed either section.

This touches only this repository. Past Discounts' website and its ingest don't change.

## What the investigation found

- Both sections are in one component, `web/components/ProjectView.tsx`, so one edit covers all three project pages.
- Their text is in `web/lib/projects.ts`: a `problem` and three `decisions` per project. Nothing else reads those fields except the tests.
- The `#decisions` address is used only inside the section itself, where Past Discounts and Job Tracker link to each other's database decision. None of the four repositories links to `#decisions` or `#problem` from anywhere else.
- `web/app/[project]/page.tsx` names both sections in the page description, so it has to change too.
- Three style rules in `ProjectView.module.css` serve only these sections: `.prose`, `.rows p` and `.rows .links`. "Built with" uses the same rows, so `.rows` itself stays.
- The READMEs of Dividend Tracker and Job Tracker both link to their decision records. **Past Discounts' repository is private, so its three decisions won't be public anywhere** until that repository is published.
- Before the change (2026-12-30): 20 tests pass, and the type check and lint are clean.

## Plan

### Phase 1: remove both sections

1. **`web/components/ProjectView.tsx`**: delete the two sections.
2. **`web/lib/projects.ts`**: delete `problem`, `decisions`, the `Decision` type, and the line about decision links in the comment at the top. `DIVIDENDS` and `JOBS` stay, for the code links.
3. **`web/app/[project]/page.tsx`**: the new description from the table above.
4. **`web/components/ProjectView.module.css`**: delete the rules nothing uses any more, and fold `dl.rows > *` into `.rows > *`, since only one list is left. "Built with" should look exactly as it does now.

**Tests**, changed before the code:

- `web/tests/pages.test.tsx`: for each project, the page's section headings are exactly "How it works" and "Built with". The new description mentions neither the problem nor decisions.
- `web/tests/projects.test.ts`: delete the two tests about decisions ("link to decision records exactly when the code is public" and "compare only with another project that compares back") and the import only they use.

Then the full set: `npm test`, `npx tsc --noEmit`, `npm run lint` and `npm run build`.

### Phase 1 results

Built 2026-12-30 as planned.

| Check | Result |
|---|---|
| Tests | 24 passed (20 before: 2 removed, 6 added, two for each project, in `web/tests/pages.test.tsx`). The 6 failed before the change, as they should. |
| Type check, lint, build | Clean |
| The built pages | Each project page has only "How it works" and "Built with". None of the old section titles or links are left. |
| Impeccable's detector on `ProjectView` | No findings |

**Different from the plan:** `PRODUCT.md`'s principle 2 also said the site links to decision records. It now says they're in the code.

**Not checked:** how the pages look in a browser. No screenshots were taken, because the owner runs the dev server.

## Design

Impeccable's detector found nothing in `ProjectView` on 2026-12-30. This is a removal, so it gets the detector and a short check instead of a full critique:

- **The page still explains itself.** The line under the name says what each project does ("How often each store runs a sale, and how deep it goes"), and the diagram follows it directly.
- **No new spacing is needed.** Every section has the same gap above it, so "How it works" moves up under the links by itself.
- **Nothing is added in their place.**

To look at afterwards, with the dev server you run: one project page on a wide window and on a phone width, light and dark.

## Rollout

Commit, push `main`, then run `/srv/carl-castillo-portfolio/scripts/deploy.sh` on the server, outside the daily jobs. The script keeps the last three releases, so going back is one command.

## Docs to update

| File | What changes |
|---|---|
| `README.md` | "Each project has a page with its problem, an architecture diagram, three key decisions and its stack" |
| `PRODUCT.md` | The purpose ("explains its problem, architecture and key decisions"), the success line ("one decision behind it") and principle 1 ("Architecture and decisions lead") |
| `DESIGN.md` | Ledger rows are for the stack only |
| `CLAUDE.md` | "update its steps, decisions, diagram and status here" |
| `docs/STATUS.md` | "with its diagram and key decisions" (this file isn't committed yet) |
| `docs/updates/2026-12-26-portfolio-site-brief.md` | One dated line under Results that links here. The rest is history and stays. |

## Decisions

- **Delete the text, don't hide it.** Text that isn't shown goes out of date without anyone noticing. Git keeps it if you want it back.
- **Keep "How it works" and "Built with".** You named two sections, and these are the others.
- **Change what `PRODUCT.md` says success is.** It becomes "a visitor can describe how one system works, and opens a live site or a repository", because the pages no longer explain a decision.

## Open questions

None that block the build. One thing to know: Past Discounts' reasons (two databases, fixed rules, the move to Postgres) disappear from public view, because its code is private. The plan accepts that.

## Files to change

| File | Change |
|---|---|
| `web/components/ProjectView.tsx` | Remove both sections |
| `web/components/ProjectView.module.css` | Remove unused rules |
| `web/lib/projects.ts` | Remove `problem`, `decisions` and the `Decision` type |
| `web/app/[project]/page.tsx` | New page description |
| `web/tests/pages.test.tsx` | Check the headings and the description |
| `web/tests/projects.test.ts` | Remove the two decision tests |
| `README.md`, `PRODUCT.md`, `DESIGN.md`, `CLAUDE.md`, `docs/STATUS.md`, the 2026-12-26 brief | Say what's true now |
