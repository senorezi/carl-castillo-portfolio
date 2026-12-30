// The projects, in the order the server runs them each morning. The home map, the
// project pages and the sitemap all read this file, so a fact is written once.
//
// The rules tests/projects.test.ts holds this file to:
// - a project that isn't live has no site link;
// - a project whose code isn't public has no code link, but a public README instead.

export type ProjectSlug = "past-discounts" | "dividend-tracker" | "job-tracker";

export type Step = { title: string; note: string };

export type Project = {
  slug: ProjectSlug;
  name: string;
  /** One line a recruiter understands. */
  summary: string;
  status: "live" | "being built";
  /** What isn't done yet, in a sentence. Only for a project that's being built. */
  statusNote: string | null;
  /** Where its data comes from, and when. */
  source: { name: string; time: string };
  site: string | null;
  code: string | null;
  /** The public README, for a project whose code is private. */
  readme: string | null;
  stackLine: readonly string[];
  steps: readonly Step[];
  stack: readonly { part: string; what: string }[];
};

const DIVIDENDS = "https://github.com/senorezi/dividend-tracker";
const JOBS = "https://github.com/senorezi/job-tracker";

export const SERVER_CODE = "https://github.com/senorezi/carl-castillo-portfolio/tree/main/server";

export const PROJECTS: readonly Project[] = [
  {
    slug: "past-discounts",
    name: "Past Discounts",
    summary: "How often each store runs a sale, and how deep it goes",
    status: "live",
    statusNote: null,
    source: { name: "Gmail", time: "6:00 AM" },
    site: "https://pastdiscounts.carlcastillo.dev",
    // Private by choice (2026-12-30): it works on a private mailbox.
    code: null,
    readme: "https://github.com/senorezi/past-discounts-readme",
    stackLine: ["Python", "Postgres", "Next.js"],
    steps: [
      { title: "A timer starts the run", note: "Every day at 6:00 AM Eastern. If the server was down, the run starts when it’s back." },
      { title: "New emails are read from Gmail", note: "Promotional emails only, with read-only access. Nothing in the mailbox changes." },
      { title: "Fixed rules find the discounts", note: "The subject, preview, image text and body are searched for percentages, dollar amounts, free shipping and more." },
      { title: "Full emails stay private", note: "They’re saved to a database that only the scraper’s account on the server can open." },
      { title: "Personal details are removed", note: "Publishing rebuilds the public database in one transaction, so a reader sees the old version or the new one, never a mix." },
      { title: "The website reads the public copy", note: "It runs under its own account, which can’t open the private database." },
    ],
    stack: [
      { part: "Scraper", what: "Python, Gmail API, a systemd timer" },
      { part: "Data", what: "Postgres, one private and one public database" },
      { part: "Website", what: "Next.js, React, TypeScript" },
      { part: "Server", what: "Ubuntu, Caddy, Cloudflare" },
    ],
  },
  {
    slug: "dividend-tracker",
    name: "Dividend Tracker",
    summary: "What each stock holding pays next, and when",
    status: "live",
    statusNote: null,
    source: { name: "Market data", time: "7:00 AM" },
    site: "https://dividends.carlcastillo.dev",
    code: DIVIDENDS,
    readme: null,
    stackLine: ["Next.js", "Postgres", "Google sign-in"],
    steps: [
      { title: "A timer asks for fresh data", note: "Every day at 7:00 AM Eastern. The address it calls is closed from outside the server." },
      { title: "Two calls fetch everything", note: "One for dividends and one for closing prices, however many holdings there are." },
      { title: "The results are saved together", note: "One transaction, so a failed fetch leaves yesterday’s numbers in place." },
      { title: "Pages read the database", note: "A visit never calls the market data service, so it never waits on it or runs into its limit." },
      { title: "Only the owner signs in", note: "Google confirms who it is. Everyone else sees a sample portfolio with real prices and made-up shares." },
    ],
    stack: [
      { part: "Website", what: "Next.js, React, TypeScript" },
      { part: "Data", what: "Postgres, Massive market data API" },
      { part: "Sign-in", what: "Google OAuth with PKCE, a signed cookie" },
      { part: "Server", what: "Ubuntu, systemd, Caddy, Cloudflare" },
    ],
  },
  {
    slug: "job-tracker",
    name: "Job Tracker",
    summary: "Which jobs a company opened or closed since yesterday",
    status: "live",
    statusNote: null,
    source: { name: "Career sites", time: "7:30 AM" },
    site: "https://jobs.carlcastillo.dev",
    code: JOBS,
    readme: null,
    stackLine: ["Python", "Postgres", "Next.js"],
    steps: [
      { title: "A timer creates the day’s runs", note: "One per company, at 7:30 AM Eastern. Creating them twice does nothing." },
      { title: "Extract fetches the job list", note: "Every page of it. If one page fails, the run fails, so there are no half lists." },
      { title: "Transform reads the jobs", note: "It checks its count against the total the careers site reports." },
      { title: "Load compares with last time", note: "It marks what’s new and what’s gone. Only a complete run can mark a job as closed." },
      { title: "Failures retry, then wait", note: "After 1, 5 and 25 minutes. Then the run is set aside for a person to look at." },
      { title: "The website shows it all", note: "Changes, open jobs, and the pipeline’s own runs. Its account can read the data but not change it." },
    ],
    stack: [
      { part: "Pipeline", what: "Python, one worker process per stage" },
      { part: "Data", what: "Postgres, for the queue, the run log and the jobs" },
      { part: "Website", what: "Next.js, React, TypeScript" },
      { part: "Server", what: "Ubuntu, systemd, Caddy, Cloudflare" },
    ],
  },
];

/** The project after this one, back to the first at the end. */
export function nextProject(slug: ProjectSlug): Project {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}

export function projectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
