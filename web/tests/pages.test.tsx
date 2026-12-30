// What the pages say, checked on the HTML the build writes.
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { generateMetadata } from "@/app/[project]/page";
import { Contact } from "@/components/Contact";
import { ProjectView } from "@/components/ProjectView";
import { ServerMap } from "@/components/ServerMap";
import { PROJECTS } from "@/lib/projects";
import { projectPath, stepId } from "@/lib/routes";

const hrefs = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);

describe("the home map", () => {
  const html = renderToStaticMarkup(<ServerMap />);

  it("links to each project, in order", () => {
    const paths: string[] = PROJECTS.map((p) => projectPath(p.slug));
    expect(hrefs(html).filter((h) => paths.includes(h))).toEqual(paths);
  });

  it("says in words where each project's data comes from, when, and its status", () => {
    for (const p of PROJECTS) {
      for (const text of [p.source.name, p.source.time, p.summary, p.status]) expect(html).toContain(text);
    }
  });
});

describe.each(PROJECTS)("$name's page", (project) => {
  const html = renderToStaticMarkup(<ProjectView project={project} />);

  it("goes from how it works to what it's built with, and nothing else", () => {
    const headings = [...html.matchAll(/<h2[^>]*>([^<]+)<\/h2>/g)].map((m) => m[1]);
    expect(headings).toEqual(["How it works", "Built with"]);
  });

  it("is described to search engines by what's on it", async () => {
    const { description } = await generateMetadata({
      params: Promise.resolve({ project: project.slug }),
      searchParams: Promise.resolve({}),
    });
    expect(description).toBe(`${project.summary}. How it works, step by step, and what it’s built with.`);
  });

  it("has a diagram whose numbers are exactly the steps, each linked to its note", () => {
    const svg = html.match(/<svg[^>]*role="group"[\s\S]*?<\/svg>/)?.[0] ?? "";
    const numbers = [...svg.matchAll(/href="#step-(\d+)"/g)].map((m) => Number(m[1])).sort((a, b) => a - b);
    expect(numbers).toEqual(project.steps.map((_, i) => i + 1));
    for (const n of numbers) expect(html).toContain(`id="${stepId(n)}"`);
  });

  it("shows the site and code links only when they exist", () => {
    expect(html.includes("Visit the site")).toBe(project.site !== null);
    expect(html.includes("View the code")).toBe(project.code !== null);
    for (const link of [project.site, project.code]) if (link) expect(hrefs(html)).toContain(link);
  });

  it("offers the README, by that name, when the code is private", () => {
    expect(html.includes("Read the README")).toBe(project.readme !== null);
    if (project.readme) expect(hrefs(html)).toContain(project.readme);
  });

  it("says what isn't finished", () => {
    expect(html).toContain(project.status);
    if (project.statusNote) expect(html).toContain(project.statusNote);
  });
});

describe("contact", () => {
  const owner = { name: "A", title: "B", line: "C", github: "https://github.com/a", email: null, resume: null };

  it("leaves out what isn't decided yet", () => {
    expect(hrefs(renderToStaticMarkup(<Contact owner={owner} />))).toEqual(["https://github.com/a"]);
  });

  it("shows every contact once it's set", () => {
    const html = renderToStaticMarkup(<Contact owner={{ ...owner, email: "a@example.com", resume: "/resume.pdf" }} />);
    expect(hrefs(html)).toEqual(["https://github.com/a", "mailto:a@example.com", "/resume.pdf"]);
  });
});
