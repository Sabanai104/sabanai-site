"use client";

import { useSyncExternalStore } from "react";
import { links } from "@/content/content";
import { useLang } from "@/providers/preferences";
import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import styles from "./Footer.module.css";

const noop = () => () => {};

export function Footer() {
  const { t } = useLang();
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => 2026);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {year} Gabriel Sabanai Trindade · {t.footer.built}
        </p>
        <div className={styles.links}>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon width={18} height={18} />
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubIcon width={18} height={18} />
          </a>
          <a href={`mailto:${links.email}`} aria-label="Email">
            <MailIcon width={18} height={18} />
          </a>
          <a href="#top" className={styles.top} aria-label={t.footer.top} title={t.footer.top}>
            <ArrowUpIcon width={18} height={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
