"use client";

import { useCallback, useSyncExternalStore } from "react";
import { content, type Lang } from "@/content/content";

export type Theme = "light" | "dark";

/**
 * Runs in <head> before first paint: picks the saved (or system) theme and
 * language and writes them onto <html>, so there is no flash of wrong theme.
 */
export const preferencesScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t);var l=localStorage.getItem("lang");if(l!=="en"&&l!=="pt"){l=(navigator.language||"").toLowerCase().indexOf("pt")===0?"pt":"en"}d.setAttribute("data-lang",l);d.setAttribute("lang",l==="pt"?"pt-BR":"en")}catch(e){}})()`;

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-lang"],
  });
  return () => observer.disconnect();
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable: preference lasts for this page view only */
  }
}

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(
    subscribe,
    () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"),
    () => "light",
  );

  const toggleTheme = useCallback(() => {
    const next: Theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    save("theme", next);
  }, []);

  return { theme, toggleTheme };
}

export function useLang() {
  const lang = useSyncExternalStore<Lang>(
    subscribe,
    () => (document.documentElement.dataset.lang === "pt" ? "pt" : "en"),
    () => "en",
  );

  const toggleLang = useCallback(() => {
    const root = document.documentElement;
    const next: Lang = root.dataset.lang === "pt" ? "en" : "pt";
    root.dataset.lang = next;
    root.lang = next === "pt" ? "pt-BR" : "en";
    save("lang", next);
  }, []);

  return { lang, toggleLang, t: content[lang] };
}
