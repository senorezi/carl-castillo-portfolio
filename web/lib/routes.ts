// Where each page lives. Links are built from here; tests/links.test.ts fails on a
// path written by hand.

export const SITE_URL = "https://carlcastillo.dev";

/** The map of the server and its projects. */
export const HOME = "/";

export const projectPath = (slug: string) => `/${slug}`;

/** A numbered step's note on a project page; its number in the diagram links here. */
export const stepId = (n: number) => `step-${n}`;
