import Link from "next/link";
import { type Project, nextProject } from "@/lib/projects";
import { projectPath, stepId } from "@/lib/routes";
import { DIAGRAMS } from "./diagrams";
import { Status } from "./Status";
import styles from "./ProjectView.module.css";

export function ProjectView({ project }: { project: Project }) {
  const Diagram = DIAGRAMS[project.slug];
  const next = nextProject(project.slug);
  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1>{project.name}</h1>
          <Status status={project.status} />
        </div>
        <p className={styles.summary}>{project.summary}</p>
        {project.statusNote && <p className={styles.note}>{project.statusNote}</p>}
        {(project.site || project.code || project.readme) && (
          <p className={styles.links}>
            {project.site && <a href={project.site}>Visit the site</a>}
            {project.code && <a href={project.code}>View the code</a>}
            {project.readme && <a href={project.readme}>Read the README</a>}
          </p>
        )}
      </header>

      <section aria-labelledby="how">
        <h2 id="how">How it works</h2>
        <div className={styles.how}>
          <figure className={styles.figure}>
            <Diagram
              titles={project.steps.map((s) => s.title)}
              label={`Architecture of ${project.name}. The numbered steps describe it.`}
            />
            {project.status !== "live" && <figcaption>Dashed parts aren’t running yet.</figcaption>}
          </figure>
          <ol role="list" className={styles.steps}>
            {project.steps.map((step, i) => (
              <li key={step.title} id={stepId(i + 1)} data-step={i + 1}>
                <span className={styles.number} aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="stack">
        <h2 id="stack">Built with</h2>
        <dl className={styles.rows}>
          {project.stack.map(({ part, what }) => (
            <div key={part}>
              <dt>{part}</dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className={styles.next}>
        <span>Next project</span>
        <Link href={projectPath(next.slug)}>{next.name}</Link>
        <span>{next.summary}</span>
      </p>
    </article>
  );
}
