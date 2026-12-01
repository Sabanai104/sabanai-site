"use client";

import { useLang } from "@/providers/preferences";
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
            <Reveal as="li" key={job.company} className={styles.item}>
              <span className={`${styles.node} ${job.current ? styles.current : ""}`} aria-hidden />
              <div className={styles.meta}>
                <span className={styles.period}>{job.period}</span>
                {job.current && <span className={styles.now}>{t.experience.present}</span>}
              </div>
              <article className={styles.card}>
                <header className={styles.cardHead}>
                  <div>
                    <h3>{job.role}</h3>
                    <p className={styles.company}>
                      <strong>{job.company}</strong> · {job.location}
                    </p>
                  </div>
                  <span className={styles.team}>{job.team}</span>
                </header>
                <ul className={styles.bullets}>
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <ul className={styles.tags}>
                  {job.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
