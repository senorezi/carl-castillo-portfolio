import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/site.module.css";
import { HOME } from "@/lib/routes";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className={styles.intro}>
      <h1>There’s no page here</h1>
      <p className={styles.line}>
        <Link href={HOME}>See the projects</Link>
      </p>
    </div>
  );
}
