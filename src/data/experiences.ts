import { ResortExperience } from "@/types/resort";

export const EXPERIENCES: ResortExperience[] = [
  {
    id: "sunset-dining",
    slug: "sunset-dining",
    title: "Sunset Dining by the Sea",
    category: "Culinary",
    description:
      "A private candlelit table set along the water's edge as the sky shifts from gold to midnight blue.",
    duration: "2.5 Hours",
    priceCents: 16000,
    pricingUnit: "per-stay",
    maxGuests: 2,
    image: "/images/experiences/private-beach-dining.webp",
    highlights: [
      "Four-course coastal menu",
      "Private shoreline table",
      "Dedicated host",
    ],
  },
  {
    id: "private-beach-escape",
    slug: "private-beach-escape",
    title: "Private Beach Escape",
    category: "Coastal",
    description:
      "Spend an unhurried afternoon in a secluded coastal cove with shaded loungers, chilled refreshments, and picnic fare.",
    duration: "Half Day",
    priceCents: 12000,
    pricingUnit: "per-stay",
    image: "/images/experiences/sunset-relaxation.webp",
    highlights: [
      "Shaded daybed setup",
      "Artisanal picnic basket",
      "Snorkeling equipment",
    ],
  },
  {
    id: "morning-yoga",
    slug: "morning-yoga",
    title: "Morning Oceanfront Yoga",
    category: "Wellness",
    description:
      "Gentle breathwork and movement on the open-air timber pavilion overlooking the morning tide.",
    duration: "60 Minutes",
    priceCents: 3500,
    pricingUnit: "per-person",
    image: "/images/spa/yoga-ocean.webp",
    highlights: [
      "Open-air ocean pavilion",
      "All levels welcome",
      "Herbal infusion afterward",
    ],
  },
  {
    id: "tropical-garden-discovery",
    slug: "tropical-garden-discovery",
    title: "Tropical Garden Discovery",
    category: "Nature",
    description:
      "A guided morning walk through Sereva's coastal flora, medicinal herbs, and shaded architectural courtyards.",
    duration: "75 Minutes",
    priceCents: 2500,
    pricingUnit: "per-person",
    image: "/images/experiences/tropical-nature.webp",
    highlights: [
      "Botanical garden tour",
      "Fresh herbal tea tasting",
      "Small group pace",
    ],
  },
  {
    id: "poolside-relaxation",
    slug: "poolside-relaxation",
    title: "Poolside Cabana Day",
    category: "Leisure",
    description:
      "Reserve a private shaded cabana beside the main infinity pool with chilled towels and afternoon refreshments.",
    duration: "Full Day",
    priceCents: 9500,
    pricingUnit: "per-stay",
    image: "/images/experiences/poolside-leisure.webp",
    highlights: [
      "Reserved infinity-edge cabana",
      "Chilled fruit & botanicals",
      "Afternoon aperitif",
    ],
  },
  {
    id: "romantic-retreat",
    slug: "romantic-retreat",
    title: "Romantic Sunset Sail",
    category: "Romance",
    description:
      "Glide along the coastline at golden hour with chilled sparkling refreshments and uninterrupted horizon views.",
    duration: "2 Hours",
    priceCents: 22000,
    pricingUnit: "per-stay",
    maxGuests: 2,
    image: "/images/experiences/romantic-getaway.webp",
    highlights: [
      "Private coastal boat",
      "Golden hour departure",
      "Canapés & refreshments",
    ],
  },
];

export function getExperienceBySlug(slug: string): ResortExperience | undefined {
  return EXPERIENCES.find((e) => e.slug === slug);
}
