import { DEFAULT_LOCALE, type Locale } from "./i18n";

/** Currencies a visitor can pick in the navbar. Each plan has a price per currency in Sanity. */
export const CURRENCIES = ["CAD", "USD"] as const;
export type Currency = (typeof CURRENCIES)[number];
export const DEFAULT_CURRENCY: Currency = "CAD";

/** A plan's `price` / `oldPrice` object from Sanity (`{ cad, usd }`). */
export type Prices = { cad?: number | null; usd?: number | null };

export function isCurrency(value: unknown): value is Currency {
  return CURRENCIES.includes(value as Currency);
}

const key = (c: Currency) => c.toLowerCase() as keyof Prices;

/** Amount in `currency`; falls back to the other currency when that one isn't set. */
export function pickPrice(prices: Prices | undefined, currency: Currency) {
  if (!prices) return null;
  for (const c of [currency, ...CURRENCIES.filter((x) => x !== currency)]) {
    const amount = prices[key(c)];
    if (amount != null) return { amount, currency: c };
  }
  return null;
}

/** e.g. "58 CAD" / "42.99 USD" (French uses a decimal comma: "42,99 USD"). */
export function formatAmount(amount: number, currency: Currency, locale: Locale = DEFAULT_LOCALE) {
  const n = Number.isInteger(amount) ? String(amount) : amount.toFixed(2).replace(".", locale === "fr" ? "," : ".");
  return `${n} ${currency}`;
}

export function formatPrice(prices: Prices | undefined, currency: Currency, locale: Locale = DEFAULT_LOCALE) {
  const p = pickPrice(prices, currency);
  return p ? formatAmount(p.amount, p.currency, locale) : "—";
}

/** Price, old price (only when it's a real discount in the same currency) and discount %. */
export function planPricing(price: Prices | undefined, oldPrice: Prices | undefined, currency: Currency, locale: Locale) {
  const now = pickPrice(price, currency);
  const before = now ? oldPrice?.[key(now.currency)] : null;
  const save = now && before && before > now.amount ? Math.round((1 - now.amount / before) * 100) : undefined;
  return {
    price: now ? formatAmount(now.amount, now.currency, locale) : "—",
    oldPrice: save && now && before ? formatAmount(before, now.currency, locale) : undefined,
    savePercent: save,
  };
}
