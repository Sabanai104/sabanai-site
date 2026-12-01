"use client";

import { useLang } from "@/providers/preferences";
import { CapIcon, StarIcon } from "./Icons";
import { Reveal } from "./Reveal";
import styles from "./Education.module.css";

export function Education() {
  const { t } = useLang();
  const e = t.education;

  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{e.eyebrow}</span>
          <h2 className="section-title">{e.title}</h2>
        </Reveal>

        <div className={styles.grid}>
          <Reveal as="article" className={styles.degree}>
            <div className={styles.icon}>
              <CapIcon width={24} height={24} />
            </div>
            <span className={styles.period}>
              {e.period} · {e.location}
            </span>
            <h3>{e.degree}</h3>
            <p className={styles.school}>{e.school}</p>

            <h4 className={styles.subhead}>{e.courseworkTitle}</h4>
            <ul className={styles.courses}>
              {e.coursework.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>

            <ul className={styles.notes}>
              {e.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="article" delay={120} className={styles.extra}>
            <h3 className={styles.extraTitle}>{e.highlightsTitle}</h3>
            <ul className={styles.highlights}>
              {e.highlights.map((h) => (
                <li key={h.title}>
                  <span className={styles.star}>
                    <StarIcon width={16} height={16} />
                  </span>
                  <div>
                    <span className={styles.hPeriod}>{h.period}</span>
                    <p>{h.title}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
