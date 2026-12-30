import { describe, expect, it } from "vitest";
import { PROJECTS, nextProject } from "@/lib/projects";

describe("projects", () => {
  it("are listed in the order the server runs them", () => {
    expect(PROJECTS.map((p) => p.slug)).toEqual(["past-discounts", "dividend-tracker", "job-tracker"]);
    expect(PROJECTS.map((p) => p.source.time)).toEqual(["6:00 AM", "7:00 AM", "7:30 AM"]);
  });

  it("only link to a site that's live, and say what's missing when it isn't", () => {
    for (const p of PROJECTS) {
      expect(p.site !== null, p.name).toBe(p.status === "live");
      expect(p.statusNote !== null, p.name).toBe(p.status === "being built");
    }
  });

  it("have either public code or a public README, never both", () => {
    for (const p of PROJECTS) expect([p.code, p.readme].filter(Boolean), p.name).toHaveLength(1);
  });

  it("lead from one to the next and back to the first", () => {
    expect(PROJECTS.map((p) => nextProject(p.slug).slug)).toEqual(["dividend-tracker", "job-tracker", "past-discounts"]);
  });
});
