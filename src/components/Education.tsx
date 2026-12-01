"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import type { HighlightKind } from "@/content/content";
import { useLang } from "@/providers/preferences";
import { GamepadIcon, LayersIcon, TrophyIcon } from "./Icons";
import { Reveal } from "./Reveal";
import styles from "./Education.module.css";

const highlightVisual: Record<
  HighlightKind,
  { logo?: string; logoAlt?: string; tone: string; icon: ReactNode; badge?: ReactNode }
> = {
  hackathon: {
    logo: "/work/olx-icon.jpg",
    logoAlt: "OLX",
    tone: "#6e0ad6",
    icon: null,
    badge: <TrophyIcon width={13} height={13} />,
  },
  junior: {
    tone: "var(--primary)",
    icon: <GamepadIcon width={26} height={26} />,
  },
  research: {
    logo: "/unb/unb-mark.svg",
    logoAlt: "UnB",
    tone: "#ffffff",
    icon: null,
    badge: <LayersIcon width={13} height={13} />,
  },
};

export function Education() {
  const { t } = useLang();
  const e = t.education;
  const [main, ...rest] = e.photos;

  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{e.eyebrow}</span>
          <h2 className="section-title">{e.title}</h2>
        </Reveal>

        <div className={styles.grid}>
          <Reveal as="article" className={styles.degree}>
            <div className={styles.gallery}>
              <figure className={styles.photoMain}>
                <Image
                  src={main.src}
                  alt={main.caption}
                  width={960}
                  height={640}
                  sizes="(min-width: 960px) 420px, 90vw"
                />
                <figcaption>{main.caption}</figcaption>
              </figure>
              {rest.map((p) => (
                <figure key={p.src} className={styles.photo}>
                  <Image src={p.src} alt={p.caption} width={960} height={640} sizes="(min-width: 960px) 200px, 45vw" />
                  <figcaption>{p.caption}</figcaption>
                </figure>
              ))}
              <span className={styles.unbBadge}>
                <Image src="/unb/unb-logo.svg" alt="UnB" width={54} height={50} unoptimized />
              </span>
            </div>

            <div className={styles.degreeBody}>
              <span className={styles.period}>
                {e.period} · {e.location}
              </span>
              <h3>{e.degree}</h3>
              <p className={styles.school}>
                <a href="https://www.unb.br/" target="_blank" rel="noopener noreferrer">
                  {e.school}
                </a>
              </p>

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

              <p className={styles.credit}>{e.photoCredit}</p>
            </div>
          </Reveal>

          <Reveal as="article" delay={120} className={styles.extra}>
            <h3 className={styles.extraTitle}>{e.highlightsTitle}</h3>
            <ul className={styles.highlights}>
              {e.highlights.map((h) => {
                const v = highlightVisual[h.kind];
                return (
                  <li key={h.title} className={styles.highlight}>
                    <span className={styles.hIcon} style={{ background: v.tone }}>
                      {v.logo ? (
                        <Image
                          src={v.logo}
                          alt={v.logoAlt ?? ""}
                          width={52}
                          height={52}
                          unoptimized={v.logo.endsWith(".svg")}
                          className={v.logo.endsWith(".svg") ? styles.contain : undefined}
                        />
                      ) : (
                        v.icon
                      )}
                      {v.badge && <span className={styles.hBadge}>{v.badge}</span>}
                    </span>
                    <div>
                      <span className={styles.hPeriod}>{h.period}</span>
                      <p>{h.title}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
