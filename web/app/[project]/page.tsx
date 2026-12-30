import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeLink } from "@/components/HomeLink";
import { ProjectView } from "@/components/ProjectView";
import { PROJECTS, projectBySlug } from "@/lib/projects";
import { projectPath } from "@/lib/routes";

// One file per project at build time; any other address is the not-found page.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ project: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[project]">): Promise<Metadata> {
  const project = projectBySlug((await params).project);
  if (!project) return {};
  return {
    title: project.name,
    description: `${project.summary}. How it works, step by step, and what it’s built with.`,
    alternates: { canonical: projectPath(project.slug) },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[project]">) {
  const project = projectBySlug((await params).project);
  if (!project) notFound();
  return (
    <>
      <HomeLink />
      <ProjectView project={project} />
    </>
  );
}
