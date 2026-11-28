import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { OrderForm } from "@/components/OrderForm";
import { PlanPrice } from "@/components/Price";
import { toPlanCard } from "@/components/PricingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { getContactInfo, getPlan } from "@/lib/data";
import { getI18n } from "@/lib/locale";
import { productNode } from "@/lib/jsonld";
import { getRoute, slugParams } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { backLink, proseText, sectionLabel, sectionTitle, sectionTop } from "@/lib/ui";

export async function generateStaticParams() {
  return slugParams("plans");
}

export async function generateMetadata({ params }: PageProps<"/[lang]/plans/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [{ locale, tr }, plan, route] = await Promise.all([getI18n(), getPlan(slug), getRoute(`/plans/${slug}`)]);
  if (!plan) return {};
  return buildMetadata(plan.seo, {
    title: tr(plan.title),
    description: tr(plan.shortDescription),
    path: `/plans/${slug}`,
    locales: route?.locales,
  }, locale);
}

// `params` is URL data: with partialPrefetching it must be read inside
// <Suspense> so the route's App Shell stays shared across every plan link.
export default function PlanPage({ params }: PageProps<"/[lang]/plans/[slug]">) {
  return (
    <>
      <section className={sectionTop}>
        <Suspense fallback={<PlanSkeleton />}>
          <PlanDetails params={params} />
        </Suspense>
      </section>
      <TestimonialsSection />
    </>
  );
}

function PlanSkeleton() {
  return (
    <div className="mx-auto grid max-w-[1100px] grid-cols-[1.1fr_1fr] items-start gap-12 max-lg:grid-cols-1" aria-busy="true">
      <div className="aspect-[16/10] animate-pulse rounded-[20px] border border-accent/20" />
      <div className="h-[420px] animate-pulse rounded-[20px] border border-accent/20" />
    </div>
  );
}

async function PlanDetails({ params }: Pick<PageProps<"/[lang]/plans/[slug]">, "params">) {
  const { slug } = await params;
  const [{ locale, ui, href }, plan, contact] = await Promise.all([getI18n(), getPlan(slug), getContactInfo()]);
  if (!plan) notFound();

  const card = toPlanCard(plan, locale);
  // The price in the WhatsApp message is added client-side, in the visitor's currency.
  const wa = whatsappLink(contact);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...productNode(plan, locale) }} />
      <div className="mx-auto grid max-w-[1100px] grid-cols-[1.1fr_1fr] items-start gap-12 max-lg:grid-cols-1">
        <div>
          <Link href={href("/#plans")} className={backLink}>
            {ui.order.back}
          </Link>
          {card.imageUrl && (
            <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-[20px] border border-accent/20">
              <Image src={card.imageUrl} alt={card.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 560px" />
            </div>
          )}
          <span className={sectionLabel}>{ui.plans.label}</span>
          <h1 className={sectionTitle}>{card.title}</h1>
          <PlanPrice price={plan.price} oldPrice={plan.oldPrice} locale={locale} saveLabel={ui.plans.save} />
          {/* Full description only; the short one is for the plan cards (falls back if no description is set). */}
          {(card.description || card.shortDescription) && (
            <p className={proseText}>{card.description || card.shortDescription}</p>
          )}
        </div>

        <OrderForm
          planId={plan._id}
          whatsappHref={wa}
          whatsappText={`${ui.order.title}: ${card.title}`}
          price={plan.price}
          locale={locale}
          labels={ui.order}
        />
      </div>
    </>
  );
}
