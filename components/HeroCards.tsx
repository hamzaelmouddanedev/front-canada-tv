import Link from "next/link";
import { Price } from "@/components/Price";
import { getI18n } from "@/lib/locale";
import type { Plan } from "@/lib/sanity/types";

const card =
  "flex flex-col items-center justify-center gap-1 rounded-2xl border bg-surface/80 px-3 py-4 text-center backdrop-blur-md transition duration-200 hover:-translate-y-1";

/** Three shortcuts under the hero buttons: 12-month plan, 1-month plan and the 24-hour free test. */
export async function HeroCards({ plans }: { plans: Plan[] }) {
  const { locale, ui, tr, href } = await getI18n();
  // A plan that isn't published in Sanity simply has no card.
  const picks = [/(^|-)12-months?($|-)/, /(^|-)1-months?($|-)/].flatMap(
    (slug) => plans.find((p) => slug.test(p.slug ?? "")) ?? [],
  );

  return (
    <div className="mt-6 grid max-w-[580px] grid-cols-3 gap-3 max-[480px]:grid-cols-1">
      {picks.map((plan) => (
        <Link key={plan._id} href={href(`/plans/${plan.slug}`)} className={`${card} border-accent/30 hover:border-accent`}>
          <span className="text-[0.82rem] font-bold text-fg">{tr(plan.title)}</span>
          <span className="text-[1.15rem] font-black text-vivid">
            <Price prices={plan.price} locale={locale} />
          </span>
          <span className="text-[0.75rem] text-muted">{ui.subscribeNow}</span>
        </Link>
      ))}
      <Link href={href("/contact?trial=24h")} className={`${card} border-warm/50 hover:border-warm`}>
        <span className="text-[0.82rem] font-bold text-fg">{ui.hero.trial.title}</span>
        <span className="text-[1.15rem] font-black text-warm">{ui.hero.trial.price}</span>
        <span className="text-[0.75rem] text-muted">{ui.hero.trial.cta}</span>
      </Link>
    </div>
  );
}
