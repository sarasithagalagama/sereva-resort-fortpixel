import { SpecialOffer } from "@/types/resort";

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: "extended-escape",
    slug: "the-extended-escape",
    title: "The Extended Escape",
    badge: "10% Savings · 5+ Nights",
    summary:
      "An illustrative 10% accommodation discount for stays of five nights or longer.",
    description:
      "Linger a little longer by the sea. Stays of five nights or more automatically receive an illustrative 10% reduction on nightly accommodation rates in our reservation calculator.",
    discountPercent: 10,
    minNights: 5,
    image: "/images/offers/extended-escape.webp",
    inclusions: [
      "10% illustrative savings on stays of 5+ nights",
      "Daily oceanfront breakfast",
      "Complimentary morning yoga access",
    ],
    terms: [
      "Applies automatically when 5 or more nights are selected.",
      "Illustrative portfolio demonstration offer.",
    ],
  },
  {
    id: "romance-at-sereva",
    slug: "romance-at-sereva",
    title: "Romance at Sereva",
    badge: "Couples Package",
    summary:
      "A configured accommodation package with optional private dining and sunset arrival.",
    description:
      "Designed for two, pairing your choice of suite or villa with a candlelit private dining credit and romantic arrival arrangement.",
    packageBonusCents: 6000,
    minNights: 2,
    image: "/images/offers/honeymoon-campaign.webp",
    inclusions: [
      "Romantic floral & botanical arrival",
      "$60 illustrative dining credit",
      "Priority sunset terrace seating",
    ],
    terms: [
      "Minimum stay of 2 nights.",
      "Cannot be combined with other promotional discounts.",
    ],
  },
  {
    id: "wellness-retreat",
    slug: "wellness-retreat",
    title: "Wellness Retreat",
    badge: "Spa & Renewal",
    summary:
      "A configured accommodation and wellness experience package for deep restoration.",
    description:
      "Pair your stay with our Sereva Signature Ritual and daily morning yoga overlooking the ocean.",
    packageBonusCents: 7500,
    minNights: 3,
    image: "/images/offers/wellness-retreat.webp",
    inclusions: [
      "$75 illustrative spa ritual credit",
      "Daily oceanfront yoga",
      "Herbal turndown infusion",
    ],
    terms: [
      "Minimum stay of 3 nights.",
      "Illustrative portfolio demonstration offer.",
    ],
  },
];

export function getOfferBySlug(slug: string): SpecialOffer | undefined {
  return SPECIAL_OFFERS.find((o) => o.slug === slug);
}
