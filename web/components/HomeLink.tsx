import Link from "next/link";
import { OWNER } from "@/lib/profile";
import { HOME } from "@/lib/routes";
import styles from "./site.module.css";

/** The way back to the map. */
export function HomeLink() {
  return (
    <p className={styles.home}>
      <Link href={HOME}>{OWNER.name}</Link>, {OWNER.title}
    </p>
  );
}
