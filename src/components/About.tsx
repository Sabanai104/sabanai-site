"use client";

import { useLang } from "@/providers/preferences";
import { Reveal } from "./Reveal";
import styles from "./About.module.css";

export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="section">
      <div className={`container ${styles.grid}`}>
        <Reveal>
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2 className="section-title">{t.about.title}</h2>
          <div className={styles.paragraphs}>
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <ul className={styles.stats}>
          {t.about.stats.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 80} className={styles.stat}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
