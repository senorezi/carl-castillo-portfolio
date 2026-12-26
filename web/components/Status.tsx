import type { Project } from "@/lib/projects";
import styles from "./site.module.css";

/** "live" or "being built", in words; the dashed outline only repeats it. */
export function Status({ status }: { status: Project["status"] }) {
  return <span className={status === "live" ? styles.status : `${styles.status} ${styles.unfinished}`}>{status}</span>;
}
