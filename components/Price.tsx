"use client";

import type { Locale } from "@/lib/i18n";
import { CURRENCIES, formatPrice, planPricing, type Prices } from "@/lib/currency";
import { cardOldPrice, cardPrice, cardSave } from "@/lib/ui";
import { setCurrency, useCurrency } from "./useCurrency";

/** A price in the visitor's currency, for server components. */
export function Price({ prices, locale }: { prices?: Prices; locale: Locale }) {
  return <>{formatPrice(prices, useCurrency(), locale)}</>;
}

/** Big price row on the plan page: price, struck-through old price and discount. */
export function PlanPrice({
  price,
  oldPrice,
  locale,
  saveLabel,
}: {
  price?: Prices;
  oldPrice?: Prices;
  locale: Locale;
  saveLabel: string;
}) {
  const p = planPricing(price, oldPrice, useCurrency(), locale);
  return (
    <div className="mb-6 flex flex-wrap items-baseline gap-[0.8rem]">
      <span className={`${cardPrice} !m-0 !text-[2.8rem]`}>{p.price}</span>
      {p.oldPrice && (
        <span className={cardOldPrice}>
          <s className="opacity-80">{p.oldPrice}</s>
          {p.savePercent ? (
            <span className={cardSave}>
              {saveLabel} {p.savePercent}%
            </span>
          ) : null}
        </span>
      )}
    </div>
  );
}

/** CAD | USD toggle; the choice applies to every price on the site. */
export function CurrencySwitch({ label, mobile = false }: { label: string; mobile?: boolean }) {
  const currency = useCurrency();
  return (
    <div className="inline-flex rounded-full border border-accent/20 bg-fg/4 p-[3px]" role="group" aria-label={label}>
      {CURRENCIES.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => setCurrency(c)}
          aria-pressed={c === currency}
          className={`cursor-pointer rounded-full font-bold tracking-[0.04em] text-muted transition duration-200 hover:text-fg aria-pressed:bg-cta aria-pressed:text-ink hover:aria-pressed:text-ink ${
            mobile ? "px-[0.9rem] py-[0.35rem] text-[0.85rem]" : "px-[0.7rem] py-[0.3rem] text-[0.78rem]"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
