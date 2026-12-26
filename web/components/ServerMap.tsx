import Link from "next/link";
import { PROJECTS, SERVER_CODE } from "@/lib/projects";
import { projectPath } from "@/lib/routes";
import { Status } from "./Status";
import styles from "./ServerMap.module.css";

/**
 * The home page: the real server, with what feeds it on the left and the projects
 * inside. It's page text with lines drawn around it, so it needs no description.
 */
export function ServerMap() {
  return (
    <div className={styles.map}>
      <p className={styles.way}>
        <span>Visitors</span>
        <i aria-hidden="true" />
        <span>Cloudflare</span>
        <i aria-hidden="true" />
      </p>
      <div className={styles.frame} aria-hidden="true" />
      <p className={styles.door}>
        <b>One server</b>
        <span>Caddy sends each visitor to the right site</span>
      </p>
      <ul role="list" className={styles.projects}>
        {PROJECTS.map((p) => (
          <li key={p.slug} className={p.status === "live" ? styles.project : `${styles.project} ${styles.unfinished}`}>
            <p className={styles.source}>
              <b>{p.source.name}</b>
              <span>
                {p.source.time} <span className={styles.zone}>Eastern</span>
              </span>
            </p>
            <Wire />
            <div className={styles.row}>
              <h2 className={styles.name}>
                <Link href={projectPath(p.slug)}>{p.name}</Link>
              </h2>
              <Status status={p.status} />
              <p className={styles.summary}>{p.summary}</p>
              <p className={styles.stack}>{p.stackLine.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className={styles.setup}>
        <a href={SERVER_CODE}>How the server is set up</a>
      </p>
    </div>
  );
}

/** The line from a source to its project: across on a wide screen, down on a phone. */
function Wire() {
  return (
    <span className={styles.wire} aria-hidden="true">
      <svg viewBox="0 0 8 10" width="8" height="10">
        <path d="M0 0 8 5 0 10Z" />
      </svg>
    </span>
  );
}
