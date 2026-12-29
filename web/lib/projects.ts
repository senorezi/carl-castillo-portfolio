// The projects, in the order the server runs them each morning. The home map, the
// project pages and the sitemap all read this file, so a fact is written once.
//
// The rules tests/projects.test.ts holds this file to:
// - a project that isn't live has no site link;
// - a project whose code isn't public has no code link and no decision links.

export type ProjectSlug = "past-discounts" | "dividend-tracker" | "job-tracker";

export type Step = { title: string; note: string };

export type Decision = {
  title: string;
  /** What was chosen, what was turned down, and why. */
  why: string;
  /** The decision record, when the repository is public. */
  record: string | null;
  /** Another project that decided the opposite, for the opposite reason. */
  compare?: { slug: ProjectSlug; text: string };
};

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
  stackLine: readonly string[];
  problem: string;
  steps: readonly Step[];
  decisions: readonly [Decision, Decision, Decision];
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
    // Private until its history has been checked for personal details.
    code: null,
    stackLine: ["Python", "Postgres", "Next.js"],
    problem:
      "“30% off” means little until you know how often a store offers it. Deal sites show today’s sale, not the history. Past Discounts reads a year of promotional emails and charts the best discount each store advertised, week by week, so you can judge whether to buy now or wait.",
    steps: [
      { title: "A timer starts the run", note: "Every day at 6:00 AM Eastern. If the server was down, the run starts when it’s back." },
      { title: "New emails are read from Gmail", note: "Promotional emails only, with read-only access. Nothing in the mailbox changes." },
      { title: "Fixed rules find the discounts", note: "The subject, preview, image text and body are searched for percentages, dollar amounts, free shipping and more." },
      { title: "Full emails stay private", note: "They’re saved to a database that only the scraper’s account on the server can open." },
      { title: "Personal details are removed", note: "Publishing rebuilds the public database in one transaction, so a reader sees the old version or the new one, never a mix." },
      { title: "The website reads the public copy", note: "It runs under its own account, which can’t open the private database." },
    ],
    decisions: [
      {
        title: "Two databases, not one with access rules",
        why: "The website can’t leak what it can’t read. Even if someone broke into it, the emails and the Gmail login would be on the other side of the wall.",
        record: null,
      },
      {
        title: "Fixed rules, not a language model",
        why: "The same email always gives the same result, every rule can be tested, and checking all the stored emails again takes about two minutes and costs nothing. The price is missing some oddly worded offers.",
        record: null,
      },
      {
        title: "Moved from SQLite to Postgres",
        why: "Speed wasn’t the reason: for one program that writes once a day, SQLite was enough. In Postgres, the database itself refuses the website anything but reading the public copy. The code reaches the data through interfaces, so the move added adapters and left the rules alone, and every row was compared before the switch.",
        record: null,
        compare: { slug: "job-tracker", text: "Job Tracker needed Postgres from the start" },
      },
    ],
    stack: [
      { part: "Scraper", what: "Python, Gmail API, a systemd timer" },
      { part: "Data", what: "Postgres, one private and one public database" },
      { part: "Website", what: "Next.js, React, TypeScript, Recharts" },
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
    stackLine: ["Next.js", "Postgres", "Google sign-in"],
    problem:
      "A brokerage shows what a holding is worth, but not plainly what it pays next and when. Dividend Tracker puts every holding’s next payout on one chart, and marks the ones that are still an estimate.",
    steps: [
      { title: "A timer asks for fresh data", note: "Every day at 7:00 AM Eastern. The address it calls is closed from outside the server." },
      { title: "Two calls fetch everything", note: "One for dividends and one for closing prices, however many holdings there are." },
      { title: "The results are saved together", note: "One transaction, so a failed fetch leaves yesterday’s numbers in place." },
      { title: "Pages read the database", note: "A visit never calls the market data service, so it never waits on it or runs into its limit." },
      { title: "Only the owner signs in", note: "Google confirms who it is. Everyone else sees a sample portfolio with real prices and made-up shares." },
    ],
    decisions: [
      {
        title: "Fetch once a day, not on every visit",
        why: "The free data plan allows about five calls a minute, and yesterday’s close is good enough for dividends. Pages stay fast, and traffic can’t break the limit.",
        record: `${DIVIDENDS}/blob/main/docs/adr/0001-fetch-once-a-day-inside-the-website.md`,
      },
      {
        title: "Every price in one call, not one call per stock",
        why: "Calls per stock would grow with the portfolio until they hit the limit. One call returns every US closing price for the day, and the site keeps the ones it needs.",
        record: `${DIVIDENDS}/blob/main/docs/adr/0002-massive-in-two-calls.md`,
      },
      {
        title: "A hand-written sign-in, not a library",
        why: "The usual library was still a beta for this version of Next.js, and the site has one user and one provider. It checks one allowed address and keeps no passwords.",
        record: `${DIVIDENDS}/blob/main/docs/adr/0003-one-owner-hand-written-sign-in.md`,
      },
    ],
    stack: [
      { part: "Website", what: "Next.js, React, TypeScript, Recharts" },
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
    stackLine: ["Python", "Postgres", "Next.js"],
    problem:
      "A careers page shows today’s openings, not what appeared or closed since yesterday. Job Tracker records each company’s whole list every day and compares it with the day before.",
    steps: [
      { title: "A timer creates the day’s runs", note: "One per company, at 7:30 AM Eastern. Creating them twice does nothing." },
      { title: "Extract fetches the job list", note: "Every page of it. If one page fails, the run fails, so there are no half lists." },
      { title: "Transform reads the jobs", note: "It checks its count against the total the careers site reports." },
      { title: "Load compares with last time", note: "It marks what’s new and what’s gone. Only a complete run can mark a job as closed." },
      { title: "Failures retry, then wait", note: "After 1, 5 and 25 minutes. Then the run is set aside for a person to look at." },
      { title: "The website shows it all", note: "Changes, open jobs, and the pipeline’s own runs. Its account can read the data but not change it." },
    ],
    decisions: [
      {
        title: "The queue is a Postgres table, not a message broker",
        why: "A few dozen runs a day don’t justify another server to run. Row locks stop two workers taking the same run, and a notification wakes the next stage.",
        record: `${JOBS}/blob/main/docs/adr/0002-queue-in-postgres-not-a-broker.md`,
      },
      {
        title: "Postgres, not SQLite",
        why: "Several programs write at once, claim work from each other and will share the data with user accounts. SQLite allows one writer at a time and has no row locks.",
        record: `${JOBS}/blob/main/docs/adr/0001-postgres-for-pipeline-data.md`,
        compare: { slug: "past-discounts", text: "Past Discounts started on SQLite" },
      },
      {
        title: "Fetch whole lists, then search them here",
        why: "People’s searches are filters over jobs already collected. However many people search, a company’s list is fetched once a day.",
        record: `${JOBS}/blob/main/docs/adr/0007-fetch-whole-lists-filter-locally.md`,
      },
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
