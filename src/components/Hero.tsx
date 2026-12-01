"use client";

import Image from "next/image";
import { links } from "@/content/content";
import { useLang } from "@/providers/preferences";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "./Icons";
import styles from "./Hero.module.css";

export function Hero() {
  const { t } = useLang();

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.glow} aria-hidden />
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <span className={styles.badge}>
            <span className={styles.dot} />
            {t.hero.available}
          </span>
          <p className={styles.greeting}>{t.hero.greeting}</p>
          <h1 className={styles.title}>
            Gabriel <span>Sabanai</span> Trindade
          </h1>
          <p className={styles.role}>{t.hero.role}</p>
          <p className={styles.tagline}>{t.hero.tagline}</p>
          <p className={styles.location}>
            <PinIcon width={16} height={16} />
            {t.hero.location}
          </p>

          <div className={styles.ctas}>
            <a href="#contact" className="btn btn-primary">
              <MailIcon width={18} height={18} />
              {t.hero.ctaContact}
            </a>
            <a href={links.cv} className="btn btn-ghost" download>
              <DownloadIcon width={18} height={18} />
              {t.hero.ctaCv}
            </a>
          </div>

          <div className={styles.socials}>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href={`mailto:${links.email}`} aria-label="Email">
              <MailIcon />
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.ring} aria-hidden />
          <div className={styles.photo}>
            <Image
              src="/profile.jpg"
              alt={t.a11y.photoAlt}
              width={400}
              height={400}
              priority
              sizes="(min-width: 960px) 360px, 240px"
            />
          </div>
          <div className={`${styles.chip} ${styles.chipTop}`}>
            <strong>500K+</strong>
            <span>DAU · Pix</span>
          </div>
          <div className={`${styles.chip} ${styles.chipBottom}`}>
            <strong>Swift</strong>
            <span>SwiftUI · UIKit</span>
          </div>
        </div>
      </div>
    </section>
  );
}
