import type { Metadata } from "next";
import { ServerMap } from "@/components/ServerMap";
import styles from "@/components/site.module.css";
import { OWNER } from "@/lib/profile";
import { HOME } from "@/lib/routes";

export const metadata: Metadata = { alternates: { canonical: HOME } };

export default function Home() {
  return (
    <>
      <header className={styles.intro}>
        <h1>{OWNER.name}</h1>
        <p>{OWNER.title}</p>
        <p className={styles.line}>{OWNER.line}</p>
      </header>
      <ServerMap />
    </>
  );
}
