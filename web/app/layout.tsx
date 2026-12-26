import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import styles from "@/components/site.module.css";
import { OWNER } from "@/lib/profile";
import { SITE_URL } from "@/lib/routes";
import "./globals.css";

const description = `${OWNER.title}. ${OWNER.line}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${OWNER.name}, ${OWNER.title}`, template: `%s · ${OWNER.name}` },
  description,
  openGraph: { type: "website", siteName: OWNER.name },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#content" className={styles.skip}>
          Skip to content
        </a>
        <div className={styles.shell}>
          <main id="content" tabIndex={-1} className={styles.main}>
            {children}
          </main>
          <footer className={styles.footer}>
            <Contact owner={OWNER} />
            <p>© 2026 {OWNER.name}. All rights reserved.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
