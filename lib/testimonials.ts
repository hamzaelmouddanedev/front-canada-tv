import type { Locale } from "./i18n";

/**
 * Customer reviews shown by components/TestimonialsSection.tsx (home page + plan pages).
 * The section is hidden while this list is empty. Add only real reviews that a customer
 * actually wrote and agreed to have published, one entry per review, in their own words.
 * `country` is an ISO 3166-1 alpha-2 code: the flag and localized country name are derived from it.
 * `plan` is the subscription length in months.
 */
export type Testimonial = {
  name: string;
  country: "US" | "CA" | "GB" | "FR" | "BR" | "TR" | "MX";
  plan: 1 | 3 | 6 | 12;
  rating: 4 | 5;
  text: Record<Locale, string>;
};

export const TESTIMONIALS: Testimonial[] = [];

/** Regional-indicator flag emoji for an ISO alpha-2 code ("CA" → 🇨🇦). */
export function flagEmoji(code: string) {
  return String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}
