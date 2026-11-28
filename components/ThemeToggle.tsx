"use client";

import { useEffect } from "react";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

function storedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_STORAGE_KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}

function applyTheme(next: Theme) {
  const root = document.documentElement;
  if (root.dataset.theme === next) return;
  const swap = () => {
    root.dataset.theme = next;
  };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return swap();
  // Cross-fade the whole page (gradients included) where View Transitions exist; else ease plain colours.
  if (document.startViewTransition) {
    document.startViewTransition(swap);
    return;
  }
  root.classList.add("theme-switching");
  swap();
  window.setTimeout(() => root.classList.remove("theme-switching"), 400);
}

const icon = "absolute inset-0 m-auto size-[18px] transition-[opacity,rotate,scale] duration-300";

/**
 * Sun (light) / moon (dark) toggle. Both icons are always rendered and CSS picks one from
 * <html data-theme>, so the server markup never mismatches the theme chosen before hydration.
 */
export function ThemeToggle({ label }: { label: string }) {
  // Follow the OS setting live until the visitor makes an explicit choice.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      if (!storedTheme()) applyTheme(mq.matches ? "light" : "dark");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next: Theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {}
    applyTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="relative flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-accent/25 bg-fg/4 text-fg transition duration-200 hover:border-accent hover:bg-accent/10 hover:text-accent"
    >
      {/* Sun: shown in light mode */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={`${icon} rotate-90 scale-50 opacity-0 light:rotate-0 light:scale-100 light:opacity-100`}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
      {/* Moon: shown in dark mode */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={`${icon} light:-rotate-90 light:scale-50 light:opacity-0`}
      >
        <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
      </svg>
    </button>
  );
}
