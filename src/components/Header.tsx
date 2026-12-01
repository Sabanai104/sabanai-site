"use client";

import { useEffect, useState } from "react";
import { useLang, useTheme } from "@/providers/preferences";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";
import styles from "./Header.module.css";

const sections = ["about", "experience", "education", "thesis", "skills", "contact"] as const;

export function Header() {
  const { t, lang, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`${styles.header} ${scrolled || open ? styles.scrolled : ""} ${open ? styles.menuOpen : ""}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.logo} onClick={() => setOpen(false)}>
          <span className={styles.mark}>GS</span>
          <span className={styles.name}>Gabriel Sabanai</span>
        </a>

        <nav
          id="main-nav"
          className={`${styles.nav} ${open ? styles.open : ""}`}
          aria-label="Main"
        >
          <ul>
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={active === id ? styles.active : ""}
                  onClick={() => setOpen(false)}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.lang}
            onClick={toggleLang}
            aria-label={t.a11y.toggleLang}
            title={t.a11y.toggleLang}
          >
            <span className={lang === "en" ? styles.on : ""}>EN</span>
            <span className={lang === "pt" ? styles.on : ""}>PT</span>
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={toggleTheme}
            aria-label={t.a11y.toggleTheme}
            title={t.a11y.toggleTheme}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
