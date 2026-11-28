/**
 * Light / dark theme. Colours themselves live in app/globals.css; this file only decides which
 * set is active by writing <html data-theme="light|dark">.
 */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/** Background per theme; keep in sync with --color-bg in app/globals.css (used for <meta theme-color>). */
export const THEME_BG: Record<Theme, string> = { dark: "#0e1116", light: "#ffffff" };

/**
 * Inline <head> script: runs before first paint so there is no flash of the wrong theme.
 * Saved choice wins; otherwise the system preference on first visit.
 */
export const themeInitScript = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";d.dataset.theme=t})()`;
