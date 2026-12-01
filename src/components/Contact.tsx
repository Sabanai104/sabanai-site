"use client";

import { links } from "@/content/content";
import { useLang } from "@/providers/preferences";
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { Reveal } from "./Reveal";
import styles from "./Contact.module.css";

export function Contact() {
  const { t } = useLang();

  const items = [
    {
      label: t.contact.email,
      value: links.email,
      href: `mailto:${links.email}`,
      icon: <MailIcon />,
      external: false,
    },
    {
      label: t.contact.linkedin,
      value: "in/gabrielsabanai",
      href: links.linkedin,
      icon: <LinkedInIcon />,
      external: true,
    },
    {
      label: t.contact.github,
      value: "Sabanai104",
      href: links.github,
      icon: <GitHubIcon />,
      external: true,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className={styles.panel}>
          <div className={styles.glow} aria-hidden />
          <div className={styles.intro}>
            <span className="eyebrow">{t.contact.eyebrow}</span>
            <h2 className={styles.title}>{t.contact.title}</h2>
            <p>{t.contact.text}</p>
          </div>

          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={styles.link}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className={styles.icon}>{item.icon}</span>
                  <span className={styles.labels}>
                    <small>{item.label}</small>
                    <span>{item.value}</span>
                  </span>
                  <ArrowIcon className={styles.arrow} width={18} height={18} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
