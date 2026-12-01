"use client";

import Image from "next/image";
import { work, type Job, type WorkMedia } from "@/content/content";
import { useLang } from "@/providers/preferences";
import { AppleIcon, ArrowIcon, GlobeIcon } from "./Icons";
import { Reveal } from "./Reveal";
import styles from "./Experience.module.css";

export function Experience() {
  const { t } = useLang();

  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{t.experience.eyebrow}</span>
          <h2 className="section-title">{t.experience.title}</h2>
        </Reveal>

        <ol className={styles.timeline}>
          {t.experience.jobs.map((job) => (
            <Reveal as="li" key={job.id} className={styles.item}>
              <span className={`${styles.node} ${job.current ? styles.current : ""}`} aria-hidden />
              <div className={styles.meta}>
                <span className={styles.period}>{job.period}</span>
                {job.current && <span className={styles.now}>{t.experience.present}</span>}
              </div>
              <JobCard job={job} />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function JobCard({ job }: { job: Job }) {
  const { t } = useLang();
  const extras = work[job.id];
  const companySite = extras.links.find((l) => l.kind === "web")?.href;

  return (
    <article className={styles.card}>
      <header className={styles.cardHead}>
        <div className={styles.logos}>
          <Logo src={extras.logo} name={job.company} bg={extras.logoBg} />
          {extras.partner && (
            <span className={styles.partner} title={`${t.experience.clientLabel}: ${extras.partner.name}`}>
              <Logo
                src={extras.partner.logo}
                name={extras.partner.name}
                bg={extras.partner.logoBg}
                small
              />
            </span>
          )}
        </div>
        <div className={styles.headText}>
          <h3>{job.role}</h3>
          <p className={styles.company}>
            {companySite ? (
              <a href={companySite} target="_blank" rel="noopener noreferrer">
                {job.company}
              </a>
            ) : (
              <strong>{job.company}</strong>
            )}{" "}
            · {job.location}
          </p>
        </div>
        <span className={styles.team}>{job.team}</span>
      </header>

      <div className={styles.body}>
        <div className={styles.text}>
          <ul className={styles.bullets}>
            {job.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          <ul className={styles.links}>
            {extras.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link.kind === "appstore" ? styles.appLink : styles.webLink}
                >
                  {link.kind === "appstore" ? (
                    <AppleIcon width={16} height={16} />
                  ) : (
                    <GlobeIcon width={16} height={16} />
                  )}
                  <span>
                    {link.kind === "appstore" && <small>App Store</small>}
                    {link.label}
                  </span>
                  <ArrowIcon width={14} height={14} className={styles.linkArrow} />
                </a>
              </li>
            ))}
          </ul>

          <ul className={styles.tags}>
            {job.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        <Media media={extras.media} alt={t.experience.screenshotAlt} />
      </div>
    </article>
  );
}

function Logo({ src, name, bg, small }: { src: string; name: string; bg?: string; small?: boolean }) {
  const size = small ? 30 : 56;
  return (
    <span
      className={`${styles.logo} ${small ? styles.logoSmall : ""}`}
      style={bg ? { background: bg } : undefined}
    >
      <Image src={src} alt={name} width={size} height={size} />
    </span>
  );
}

function Media({ media, alt }: { media: WorkMedia; alt: string }) {
  if (media.type === "browser") {
    return (
      <figure className={styles.media}>
        <div className={styles.browser}>
          <div className={styles.browserBar} aria-hidden>
            <span />
            <span />
            <span />
            <em>{media.url}</em>
          </div>
          <Image
            src={media.image}
            alt={`${alt} ${media.caption}`}
            width={1280}
            height={800}
            sizes="(min-width: 1100px) 340px, 90vw"
          />
        </div>
        <figcaption>{media.caption}</figcaption>
      </figure>
    );
  }

  return (
    <figure className={styles.media}>
      <div className={styles.phones}>
        {media.images.map((src, i) => (
          <div key={src} className={styles.phone} data-index={i}>
            <Image
              src={src}
              alt={`${alt} ${media.caption} (${i + 1})`}
              width={392}
              height={696}
              sizes="120px"
            />
          </div>
        ))}
      </div>
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}
