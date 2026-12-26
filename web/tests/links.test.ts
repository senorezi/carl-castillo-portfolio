// Pages build their addresses from lib/routes.ts, so a path written by hand can't
// drift from the real routes.
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.join(__dirname, "..");
const HAND_WRITTEN = /["'`](\/["'`?#]|\/(?:past-discounts|dividend-tracker|job-tracker)\b)/;
// Next's typed route props name a route, not a link: PageProps<"/[project]">.
const ROUTE_TYPE = /\b(?:Layout|Page)Props<["'][^"']*["']>/g;

function sourceFiles(dir: string): string[] {
  return readdirSync(path.join(root, dir)).flatMap((name) => {
    const rel = path.posix.join(dir, name);
    if (statSync(path.join(root, rel)).isDirectory()) return sourceFiles(rel);
    return /\.tsx?$/.test(name) ? [rel] : [];
  });
}

describe("links", () => {
  it("recognizes a hand-written path", () => {
    expect(HAND_WRITTEN.test('<Link href="/">')).toBe(true);
    expect(HAND_WRITTEN.test('<Link href="/job-tracker">')).toBe(true);
    expect(HAND_WRITTEN.test('"https://pastdiscounts.carlcastillo.dev"')).toBe(false);
    expect(HAND_WRITTEN.test('"@/lib/routes"')).toBe(false);
  });

  it("finds none outside lib/routes.ts", () => {
    const found = ["app", "components", "lib"]
      .flatMap(sourceFiles)
      .filter((file) => file !== "lib/routes.ts")
      .flatMap((file) =>
        readFileSync(path.join(root, file), "utf8")
          .split("\n")
          .filter((line) => !/^\s*(\/\/|\/\*|\*)/.test(line) && HAND_WRITTEN.test(line.replace(ROUTE_TYPE, "")))
          .map((line) => `${file}: ${line.trim()}`),
      );
    expect(found).toEqual([]);
  });
});
