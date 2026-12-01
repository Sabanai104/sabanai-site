"use client";

import { useLang } from "@/providers/preferences";
import { Reveal } from "./Reveal";
import styles from "./Skills.module.css";

export function Skills() {
  const { t } = useLang();

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{t.skills.eyebrow}</span>
          <h2 className="section-title">{t.skills.title}</h2>
        </Reveal>

        <div className={styles.grid}>
          {t.skills.groups.map((group, i) => (
            <Reveal as="article" key={group.title} delay={i * 80} className={styles.card}>
              <span className={styles.index}>0{i + 1}</span>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <span>{item.name}</span>
                    <small>{item.level}</small>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
