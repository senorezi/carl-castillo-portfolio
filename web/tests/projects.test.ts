import { describe, expect, it } from "vitest";
import { PROJECTS, nextProject, projectBySlug } from "@/lib/projects";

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

  it("link to decision records exactly when the code is public", () => {
    for (const p of PROJECTS) {
      for (const d of p.decisions) {
        if (p.code === null) expect(d.record, d.title).toBeNull();
        else expect(d.record, d.title).toMatch(new RegExp(`^${p.code}/blob/main/docs/adr/\\d{4}-[a-z-]+\\.md$`));
      }
    }
  });

  it("compare only with another project that compares back", () => {
    for (const p of PROJECTS) {
      for (const d of p.decisions) {
        if (!d.compare) continue;
        const other = projectBySlug(d.compare.slug);
        expect(other?.decisions.some((o) => o.compare?.slug === p.slug)).toBe(true);
      }
    }
  });

  it("lead from one to the next and back to the first", () => {
    expect(PROJECTS.map((p) => nextProject(p.slug).slug)).toEqual(["dividend-tracker", "job-tracker", "past-discounts"]);
  });
});
