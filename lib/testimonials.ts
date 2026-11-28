import type { Locale } from "./i18n";

/**
 * Customer reviews shown by components/TestimonialsSection.tsx (home page + plan pages).
 * Replace these sample entries with real reviews from your customers before going live.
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

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Michael R.",
    country: "US",
    plan: 12,
    rating: 5,
    text: {
      en: "Every NFL game in HD with zero buffering. Setup on my Firestick took five minutes. Best money I've spent this year.",
      fr: "Tous les matchs de la NFL en HD sans aucune mise en mémoire tampon. L'installation sur ma Firestick a pris cinq minutes.",
    },
  },
  {
    name: "Sophie L.",
    country: "CA",
    plan: 6,
    rating: 5,
    text: {
      en: "Finally all my Québec channels plus the hockey games in one place. The 4K is crystal clear on our Samsung TV.",
      fr: "Enfin toutes mes chaînes québécoises et les matchs de hockey au même endroit. La 4K est d'une netteté parfaite sur notre télé Samsung.",
    },
  },
  {
    name: "James T.",
    country: "GB",
    plan: 12,
    rating: 5,
    text: {
      en: "Premier League every weekend, smooth 60fps and the catch-up is brilliant. Support answered on WhatsApp within minutes.",
      fr: "La Premier League chaque week-end, fluide à 60 i/s, et le rattrapage est génial. Le soutien m'a répondu sur WhatsApp en quelques minutes.",
    },
  },
  {
    name: "Camille D.",
    country: "FR",
    plan: 3,
    rating: 5,
    text: {
      en: "I tried the free trial and subscribed the same day. Huge VOD library with French subtitles, and it works on every device at home.",
      fr: "J'ai testé l'essai gratuit et je me suis abonnée le jour même. Énorme catalogue VOD avec sous-titres français, et ça marche sur tous nos appareils.",
    },
  },
  {
    name: "Lucas M.",
    country: "BR",
    plan: 12,
    rating: 5,
    text: {
      en: "Brasileirão, Libertadores and all the novelas. Stable even during the big matches. Highly recommended!",
      fr: "Le Brasileirão, la Libertadores et toutes les telenovelas. Stable même pendant les grands matchs. Je recommande vivement!",
    },
  },
  {
    name: "Emre K.",
    country: "TR",
    plan: 6,
    rating: 5,
    text: {
      en: "All the Turkish channels and Süper Lig live, plus great movies for the kids. The EPG makes it really easy to use.",
      fr: "Toutes les chaînes turques et la Süper Lig en direct, plus de super films pour les enfants. Le guide EPG le rend très simple à utiliser.",
    },
  },
  {
    name: "Alejandra G.",
    country: "MX",
    plan: 3,
    rating: 5,
    text: {
      en: "Liga MX, boxing PPV and my favourite series, all on my phone and TV. Great value compared to cable.",
      fr: "La Liga MX, la boxe à la carte et mes séries préférées, sur mon téléphone et ma télé. Excellent rapport qualité-prix comparé au câble.",
    },
  },
  {
    name: "Ashley P.",
    country: "US",
    plan: 1,
    rating: 4,
    text: {
      en: "Started with one month to test it and I'm already upgrading to the yearly plan. Channel list is massive.",
      fr: "J'ai commencé avec un mois pour tester et je passe déjà au forfait annuel. La liste de chaînes est immense.",
    },
  },
  {
    name: "Marc-André B.",
    country: "CA",
    plan: 12,
    rating: 5,
    text: {
      en: "We cut cable and don't miss it at all. RDS, TSN and every Canadiens game. Activation was instant.",
      fr: "On a coupé le câble et on ne s'en ennuie pas du tout. RDS, TSN et tous les matchs du Canadien. L'activation a été instantanée.",
    },
  },
  {
    name: "Olivia H.",
    country: "GB",
    plan: 6,
    rating: 5,
    text: {
      en: "Works perfectly on my Apple TV and the kids' tablets at the same time. Picture quality is better than our old Sky box.",
      fr: "Fonctionne parfaitement sur mon Apple TV et les tablettes des enfants en même temps. Meilleure image que notre ancien décodeur Sky.",
    },
  },
  {
    name: "Thomas P.",
    country: "FR",
    plan: 12,
    rating: 5,
    text: {
      en: "Ligue 1, Champions League and all the French channels in Full HD. Very responsive and friendly support.",
      fr: "Ligue 1, Ligue des champions et toutes les chaînes françaises en Full HD. Un soutien très réactif et sympathique.",
    },
  },
  {
    name: "Beatriz S.",
    country: "BR",
    plan: 6,
    rating: 5,
    text: {
      en: "I live abroad and can watch Globo and all my Brazilian channels again. It feels like being home.",
      fr: "Je vis à l'étranger et je peux de nouveau regarder Globo et toutes mes chaînes brésiliennes. C'est comme être à la maison.",
    },
  },
  {
    name: "Zeynep A.",
    country: "TR",
    plan: 12,
    rating: 4,
    text: {
      en: "Great selection of Turkish series and news. Had a small setup question and they walked me through it right away.",
      fr: "Belle sélection de séries et de nouvelles turques. J'avais une petite question d'installation et on m'a guidée tout de suite.",
    },
  },
  {
    name: "Diego H.",
    country: "MX",
    plan: 12,
    rating: 5,
    text: {
      en: "Every Liga MX and NFL game without interruptions. My whole family uses it every day. Totally worth it.",
      fr: "Tous les matchs de la Liga MX et de la NFL sans interruption. Toute ma famille l'utilise chaque jour. Ça vaut vraiment le coup.",
    },
  },
];

/** Regional-indicator flag emoji for an ISO alpha-2 code ("CA" → 🇨🇦). */
export function flagEmoji(code: string) {
  return String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}
