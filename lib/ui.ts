/**
 * Tailwind class strings shared by several components. Kept in one place so the
 * design stays consistent; Tailwind picks the classes up because it scans this file.
 */

// Layout
export const section = "px-8 py-24 max-[480px]:px-[1.2rem] max-[480px]:py-16";
export const sectionTop = `${section} pt-[calc(var(--nav-h)+3rem)] max-[480px]:pt-[calc(var(--nav-h)+3rem)]`;
export const sectionHeadCenter = "mb-14 text-center";
export const emptyNote = "py-8 text-center text-muted";

// Section typography
export const sectionLabel = "mb-4 inline-block text-xs font-bold tracking-[0.08em] text-spot uppercase";
export const sectionTitle = "mb-4 text-[clamp(1.6rem,3.5vw,2.5rem)] leading-[1.3] font-extrabold text-fg";
export const sectionSub = "max-w-[560px] text-base leading-[1.8] whitespace-pre-line text-muted";
export const sectionSubCenter = `${sectionSub} mx-auto`;
export const proseText = "text-base leading-[1.85] whitespace-pre-line text-fg";
export const backLink = "mb-6 inline-block text-[0.9rem] font-semibold text-accent transition-colors hover:text-fg";

// Buttons
export const btnPrimary =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-cta px-8 py-[0.85rem] text-base font-bold text-ink shadow-[0_8px_24px_-10px_color-mix(in_oklab,var(--color-turquoise)_70%,transparent)] transition-[background-position,translate,opacity] duration-300 hover:-translate-y-0.5 hover:bg-right disabled:cursor-wait disabled:opacity-60 disabled:hover:translate-y-0";
export const btnOutline =
  "inline-flex cursor-pointer items-center justify-center rounded-full border border-vivid px-8 py-[0.85rem] text-base font-semibold text-fg transition-[translate] duration-300 [--fill:var(--color-bg)] hover:-translate-y-0.5 hover:[--fill:color-mix(in_oklab,var(--color-lavender)_18%,var(--color-bg))]";

// Cards
export const infoCard =
  "flex items-center gap-4 rounded-xl border border-accent/20 bg-tint/10 px-[1.2rem] py-4 transition duration-200";
export const infoCardHover = "hover:border-accent/40 hover:bg-tint/20";
export const featureIcon =
  "flex size-10 min-w-10 items-center justify-center rounded-[10px] bg-cta text-[1.1rem] text-ink";
export const cardPrice = "mb-[0.3rem] text-[2.4rem] leading-none font-black text-fg";
export const cardOldPrice = "mb-[0.3rem] text-[0.95rem] text-muted";
export const cardSave =
  "ml-[0.4rem] inline-block rounded-full bg-warm/15 px-[0.55rem] py-[0.1rem] text-[0.72rem] font-bold text-warm";
/** Bordered content panel (policy articles, sitemap groups). */
export const panelCard = "rounded-[20px] border border-accent/20 bg-tint/10 p-7 max-[480px]:px-[1.2rem] max-[480px]:py-6";
export const chip =
  "inline-block rounded-full border border-current px-[0.6rem] py-[0.15rem] text-[0.7rem] font-bold text-accent";

// Forms
export const formCard = "rounded-[20px] border border-accent/20 bg-tint/10 p-8 max-[480px]:px-[1.2rem] max-[480px]:py-6";
export const formGrid = "grid gap-4";
export const fieldLabel = "mb-[0.4rem] block text-[0.82rem] font-semibold text-muted";
const fieldBase =
  "rounded-xl border border-accent/20 bg-bg/60 py-[0.8rem] text-[0.95rem] text-fg transition duration-200 focus:border-accent focus:ring-3 focus:ring-accent/20 focus:outline-none";
export const fieldInput = `${fieldBase} w-full px-4`;
/** Fixed-width country-code select that sits left of the phone input. */
export const fieldSelect = `${fieldBase} w-[6.5rem] shrink-0 cursor-pointer px-2`;
export const honeypot = "absolute -left-[10000px] size-px overflow-hidden";
const formMsg = "rounded-xl border px-4 py-[0.8rem] text-[0.9rem] leading-[1.6]";
export const formMsgOk = `${formMsg} border-accent/40 bg-accent/12 text-accent`;
export const formMsgErr = `${formMsg} border-danger/50 bg-danger/12 text-danger`;
