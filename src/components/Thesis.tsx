"use client";

import Image from "next/image";
import { links } from "@/content/content";
import { useLang } from "@/providers/preferences";
import { CheckIcon, DownloadIcon, FileIcon } from "./Icons";
import { Reveal } from "./Reveal";
import styles from "./Thesis.module.css";

const NPS_MIN = 7;
const NPS_MAX = 10;
const ATTRAKDIFF = { web: 8, prod: 13, total: 18 };

export function Thesis() {
  const { t, lang } = useLang();
  const th = t.thesis;
  const fmt = (n: number) => n.toLocaleString(lang === "pt" ? "pt-BR" : "en-US", { minimumFractionDigits: 1 });

  return (
    <section id="thesis" className="section section-alt">
      <div className="container">
        {/* ---------- Header ---------- */}
        <Reveal className={styles.head}>
          <span className="eyebrow">{th.eyebrow}</span>
          <h2 className={styles.title}>{th.title}</h2>
          <p className={styles.subtitle}>{th.subtitle}</p>

          <dl className={styles.meta}>
            {th.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.downloadRow}>
            <a href={links.thesis} className="btn btn-primary" download>
              <DownloadIcon width={18} height={18} />
              {th.download}
            </a>
            <span className={styles.hint}>
              <FileIcon width={16} height={16} />
              {th.downloadHint}
            </span>
          </div>
        </Reveal>

        {/* ---------- Problem + before/after ---------- */}
        <div className={styles.problemGrid}>
          <Reveal className={styles.card}>
            <h3 className={styles.cardTitle}>{th.problemTitle}</h3>
            {th.problem.map((p) => (
              <p key={p} className={styles.text}>
                {p}
              </p>
            ))}
            <blockquote className={styles.question}>“{th.question}”</blockquote>
          </Reveal>

          <Reveal delay={120} className={`${styles.card} ${styles.beforeAfter}`}>
            <figure className={styles.before}>
              <span className={`${styles.tag} ${styles.tagBefore}`}>{th.beforeLabel}</span>
              <div className={styles.phone}>
                <Image
                  src="/tcc/before-mobile.jpg"
                  alt={th.beforeCaption}
                  width={430}
                  height={932}
                  sizes="140px"
                />
              </div>
              <figcaption>{th.beforeCaption}</figcaption>
            </figure>
            <figure className={styles.after}>
              <span className={`${styles.tag} ${styles.tagAfter}`}>{th.afterLabel}</span>
              <div className={styles.shot}>
                <Image
                  src="/tcc/production.jpg"
                  alt={th.afterCaption}
                  width={1219}
                  height={648}
                  sizes="(min-width: 960px) 420px, 90vw"
                />
              </div>
              <figcaption>{th.afterCaption}</figcaption>
            </figure>
          </Reveal>
        </div>

        {/* ---------- Objectives + methods ---------- */}
        <div className={styles.objGrid}>
          <Reveal className={styles.card}>
            <h3 className={styles.cardTitle}>{th.objectivesTitle}</h3>
            <p className={styles.general}>{th.generalObjective}</p>
            <ol className={styles.objectives}>
              {th.objectives.map((o, i) => (
                <li key={o}>
                  <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.objText}>{o}</span>
                  <span className={styles.done} title={th.doneLabel}>
                    <CheckIcon width={14} height={14} />
                    <span className={styles.doneLabel}>{th.doneLabel}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={120} className={styles.card}>
            <h3 className={styles.cardTitle}>{th.methodTitle}</h3>
            <ul className={styles.chips}>
              {th.method.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ---------- Results ---------- */}
        <Reveal className={styles.resultsHead}>
          <h3 className={styles.sectionSub}>{th.resultsTitle}</h3>
          <p className={styles.text}>{th.resultsIntro}</p>
        </Reveal>

        <div className={styles.resultsGrid}>
          <Reveal className={`${styles.card} ${styles.chartCard}`}>
            <h4 className={styles.chartTitle}>{th.nps.title}</h4>
            <p className={styles.chartCaption}>{th.nps.caption}</p>
            <div className={styles.bars} role="list">
              {th.nps.bars.map((b, i) => {
                const pct = ((b.value - NPS_MIN) / (NPS_MAX - NPS_MIN)) * 100;
                return (
                  <div key={b.label} className={styles.barCol} role="listitem">
                    <span className={styles.barValue}>{fmt(b.value)}</span>
                    <div className={styles.barTrack}>
                      <div
                        className={`${styles.bar} ${i === th.nps.bars.length - 1 ? styles.barHi : ""}`}
                        style={{ height: `${pct}%` }}
                      />
                    </div>
                    <span className={styles.barLabel}>{b.label}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className={styles.statStack}>
            {th.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80} className={styles.stat}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className={`${styles.card} ${styles.chartCard}`}>
            <h4 className={styles.chartTitle}>{th.attrakdiff.title}</h4>
            <p className={styles.chartCaption}>{th.attrakdiff.caption}</p>
            <div className={styles.hbars}>
              {[
                { label: th.attrakdiff.web, value: ATTRAKDIFF.web, hi: false },
                { label: th.attrakdiff.prod, value: ATTRAKDIFF.prod, hi: true },
              ].map((r) => (
                <div key={r.label} className={styles.hrow}>
                  <div className={styles.hlabel}>
                    <span>{r.label}</span>
                    <strong>
                      {r.value}/{ATTRAKDIFF.total}
                    </strong>
                  </div>
                  <div className={styles.htrack}>
                    <div
                      className={`${styles.hbar} ${r.hi ? styles.barHi : ""}`}
                      style={{ width: `${(r.value / ATTRAKDIFF.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* ---------- Prototype gallery + conclusion ---------- */}
        <div className={styles.protoGrid}>
          <Reveal className={`${styles.card} ${styles.proto}`}>
            <h3 className={styles.cardTitle}>{th.prototypeTitle}</h3>
            <div className={styles.protoImages}>
              {["/tcc/proto-home.jpg", "/tcc/proto-trail.jpg"].map((src) => (
                <div key={src} className={styles.phone}>
                  <Image src={src} alt={th.prototypeCaption} width={430} height={932} sizes="140px" />
                </div>
              ))}
              <div className={styles.flow}>
                <Image
                  src="/tcc/proto-cheetah.jpg"
                  alt={th.prototypeCaption}
                  width={1014}
                  height={539}
                  sizes="(min-width: 960px) 360px, 90vw"
                />
              </div>
            </div>
            <p className={styles.chartCaption}>{th.prototypeCaption}</p>
          </Reveal>

          <Reveal delay={120} className={`${styles.card} ${styles.conclusion}`}>
            <h3 className={styles.cardTitle}>{th.conclusionTitle}</h3>
            <p className={styles.text}>{th.conclusion}</p>
            <a href={links.thesis} className={`btn btn-ghost ${styles.conclusionBtn}`} download>
              <DownloadIcon width={18} height={18} />
              {th.download}
            </a>
            <p className={styles.credit}>{th.imageCredit}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
