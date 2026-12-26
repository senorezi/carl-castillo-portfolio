import type { OWNER } from "@/lib/profile";
import styles from "./site.module.css";

/** The ways to reach the owner; one that isn't decided yet isn't shown. */
export function Contact({ owner }: { owner: typeof OWNER }) {
  return (
    <ul role="list" className={styles.contact}>
      <li>
        <a href={owner.github}>GitHub</a>
      </li>
      {owner.email && (
        <li>
          <a href={`mailto:${owner.email}`}>Email</a>
        </li>
      )}
      {owner.resume && (
        <li>
          <a href={owner.resume}>Résumé (PDF)</a>
        </li>
      )}
    </ul>
  );
}
