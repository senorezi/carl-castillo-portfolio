# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js static export (`output: "export"`), served as files by Caddy. No server process, database or API. Decided 2026-12-25.

## Users

Engineers who interview: hiring managers and senior engineers filling systems and cloud roles (confirmed 2026-12-25). They arrive from a résumé, an application or GitHub, often between meetings, with several candidates open. They want to judge how Carl designs, builds and runs a system. Recruiters are secondary: the first line of each project has to make sense to them too.

## Product Purpose

The hub for Carl Castillo's projects. Each project has a page that shows how it works and what it's built with, and links to the live site and the code. Success: a visitor can describe how one system works, and opens a live site or a repository. Until 2026-12-30 the pages also explained the problem and three key decisions.

## Positioning

The projects aren't demos. Each runs on a daily schedule with real data, on one server Carl set up and operates, and its code and decision records can be read next to it.

## Operating Context

- Three projects, each with its own site and repository:
  - **Past Discounts** (pastdiscounts.carlcastillo.dev): reads promotional emails daily, finds discounts with fixed rules, and publishes a redacted copy. Live.
  - **Dividend Tracker**: holdings, values and next dividends from one market-data fetch a day. Live since 2026-12-21 inside Past Discounts' site; moving to its own address.
  - **Job Tracker**: records companies' job lists daily through a three-stage pipeline on Postgres. The pipeline is built and tested; the server setup and website aren't.
- One server runs all of them behind Cloudflare. This repository's `server/` folder holds the shared base.
- Each project site links back here with one slim line at the top.

## Capabilities and Constraints

- Pages: home, and one page per project.
- Static only: nothing on the site can show live data unless it was true at build time.
- A project that isn't live says so. A link that doesn't work yet isn't shown as a link.
- Address: `carlcastillo.dev` (registered 2026-12-26), with the projects on subdomains.

## Brand Commitments

- Name: **Carl Castillo**. Title: **Sr Systems/Cloud Engineer**.
- About him: the name, the title and one line, nothing more (confirmed 2026-12-25; a fuller home page was removed on 2026-12-16 as "too much").
- Contact, all public by his choice: GitHub (`senorezi`), an email address, and a résumé as a PDF.
- The site looks like the work of the same author as Past Discounts ("The Price Ledger", its `DESIGN.md`).
- Voice: plain, factual, candid about limits.
- No license: "Copyright © 2026 Carl Castillo. All rights reserved."

## Evidence on Hand

- The manuals, plans and results in each repository; decision records in Dividend Tracker (5) and Job Tracker (7). Past Discounts has none as separate files; its decisions are in its production plan.
- Mermaid diagrams in the Dividend Tracker and Job Tracker READMEs.
- No testimonials, user counts, employers or years of experience are confirmed for this site. Don't invent them.

## Product Principles

1. **The system is the exhibit.** Architecture leads; the person is introduced in one line.
2. **Every claim can be checked.** It links to the live site and to the code, where the decision records are. Past Discounts' code is private, so it links to a README.
3. **Say what isn't finished.** "Being built" is a fact, not something to hide.
4. **Understandable in a minute, worth ten.** The first line works for a recruiter; the depth is there for an engineer.

## Accessibility & Inclusion

WCAG 2.2 AA. Every diagram has a text equivalent, nothing is conveyed by color alone, and everything works by keyboard and on a phone.
