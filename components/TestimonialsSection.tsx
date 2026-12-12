import { getI18n } from "@/lib/locale";
import { TESTIMONIALS, flagEmoji, type Testimonial } from "@/lib/testimonials";
import { section, sectionHeadCenter, sectionLabel, sectionSubCenter, sectionTitle } from "@/lib/ui";

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <div role="img" aria-label={label} className="flex gap-0.5 text-warm">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} aria-hidden viewBox="0 0 24 24" width={16} height={16} fill={i < rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round">
          <path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z" />
        </svg>
      ))}
    </div>
  );
}

type CardProps = { review: Testimonial; country: string; planLabel: string; quote: string; starsLabel: string; hidden?: boolean };

function ReviewCard({ review, country, planLabel, quote, starsLabel, hidden }: CardProps) {
  const initials = review.name.split(/[\s-]+/).map((w) => w[0]).join("").slice(0, 2);
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="mr-6 flex w-[340px] shrink-0 flex-col rounded-[20px] border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 max-[480px]:w-[280px]"
    >
      <div className="flex items-center justify-between gap-3">
        <Stars rating={review.rating} label={starsLabel} />
        <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-0.5 text-[0.72rem] font-bold whitespace-nowrap text-accent">
          {planLabel}
        </span>
      </div>
      <blockquote className="mt-4 mb-6 flex-1 text-[0.95rem] leading-[1.7] text-fg">“{quote}”</blockquote>
      <figcaption className="flex items-center gap-3">
        <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cta text-sm font-extrabold text-ink">
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block font-bold text-fg">{review.name}</span>
          <span className="flex items-center gap-1.5 text-[0.82rem] text-muted">
            <span aria-hidden className="text-base leading-none">{flagEmoji(review.country)}</span>
            {country}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Customer reviews from several countries, in two auto-scrolling rows (home page + plan pages). */
export async function TestimonialsSection({ id = "testimonials" }: { id?: string }) {
  if (!TESTIMONIALS.length) return null;
  const { locale, ui } = await getI18n();
  const l = ui.testimonials;
  const headingId = `${id}-title`;
  const regionNames = new Intl.DisplayNames([locale], { type: "region" });

  const countries = [...new Set(TESTIMONIALS.map((r) => r.country))];
  const average = TESTIMONIALS.reduce((sum, r) => sum + r.rating, 0) / TESTIMONIALS.length;
  const averageText = average.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const card = (review: Testimonial, key: string, hidden: boolean) => (
    <ReviewCard
      key={key}
      review={review}
      hidden={hidden}
      country={regionNames.of(review.country) ?? review.country}
      planLabel={review.plan === 1 ? l.planOne : l.plan.replace("{n}", String(review.plan))}
      quote={review.text[locale]}
      starsLabel={l.stars.replace("{n}", String(review.rating))}
    />
  );

  // Two rows moving in opposite directions; each list is rendered twice so the -50% translate loops seamlessly.
  const half = Math.ceil(TESTIMONIALS.length / 2);
  const rows = [
    { items: TESTIMONIALS.slice(0, half), anim: "animate-scroll-ltr" },
    { items: TESTIMONIALS.slice(half), anim: "animate-scroll-rtl" },
  ];

  return (
    <section id={id} aria-labelledby={headingId} className={`${section} relative isolate overflow-hidden px-0! max-[480px]:px-0!`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 size-[560px] rounded-full opacity-[0.10] blur-3xl bg-[radial-gradient(circle_at_center,var(--color-sky),var(--color-lavender)_55%,transparent_70%)]" />
      </div>

      <div className={`${sectionHeadCenter} px-8 max-[480px]:px-[1.2rem]`}>
        <span className={sectionLabel}>{l.label}</span>
        <h2 id={headingId} className={sectionTitle}>{l.title}</h2>
        <p className={sectionSubCenter}>{l.sub}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <div className="flex items-center gap-3">
            <span className="text-[2rem] leading-none font-black text-fg">{averageText}</span>
            <span className="text-left">
              <Stars rating={Math.round(average)} label={l.stars.replace("{n}", averageText)} />
              <span className="text-xs text-muted">{l.rating}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[2rem] leading-none font-black text-fg">{countries.length}</span>
            <span className="text-xs text-muted">{l.countries}</span>
          </div>
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {countries.map((code) => (
            <li key={code} className="flex items-center gap-1.5 rounded-full border border-line bg-fg/4 px-3 py-1 text-[0.82rem] font-semibold text-muted">
              <span aria-hidden className="text-base leading-none">{flagEmoji(code)}</span>
              {regionNames.of(code)}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-6">
        {rows.map((row, r) => (
          <div
            key={r}
            className="overflow-hidden mask-[linear-gradient(90deg,transparent,#000_80px,#000_calc(100%-80px),transparent)] motion-reduce:overflow-x-auto motion-reduce:mask-none"
          >
            <div
              className={`flex w-max py-2 motion-reduce:pl-6 ${row.anim} hover:[animation-play-state:paused] motion-reduce:animate-none`}
              style={{ animationDuration: `${row.items.length * 9}s` }}
            >
              {row.items.map((review, i) => card(review, `a${i}`, false))}
              {/* Duplicate set for the seamless loop; hidden from assistive tech and skipped when motion is reduced. */}
              <div className="contents motion-reduce:hidden">
                {row.items.map((review, i) => card(review, `b${i}`, true))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
