import { SpaTreatment } from "@/types/resort";

export const SPA_TREATMENTS: SpaTreatment[] = [
  {
    id: "sereva-signature-ritual",
    slug: "sereva-signature-ritual",
    name: "Sereva Signature Ritual",
    subtitle: "Full-body botanical renewal",
    description:
      "A 90-minute restorative ritual combining warm herbal compresses, slow rhythmic massage, and aromatic coastal oils.",
    durationMinutes: 90,
    priceCents: 19500,
    image: "/images/spa/treatment-room.webp",
    highlights: [
      "Warm botanical compress",
      "Slow, rhythmic full-body massage",
      "Private herbal tea service",
    ],
  },
  {
    id: "rest-restore-massage",
    slug: "rest-and-restore-massage",
    name: "Rest & Restore Massage",
    subtitle: "Deep relaxation for travel-weary muscles",
    description:
      "Tailored pressure and warm sesame-bergamot oil designed to ease tension and invite deep rest.",
    durationMinutes: 60,
    priceCents: 14500,
    image: "/images/spa/relaxation-lounge.webp",
    highlights: [
      "Customized pressure",
      "Warm aromatic oils",
      "Scalp & shoulder release",
    ],
  },
  {
    id: "botanical-body-ritual",
    slug: "botanical-body-ritual",
    name: "Botanical Body Ritual",
    subtitle: "Sea salt polish & mineral wrap",
    description:
      "Gentle sea-salt exfoliation followed by a mineral-rich botanical wrap and hydrating body balm.",
    durationMinutes: 75,
    priceCents: 16500,
    image: "/images/spa/spa-garden.webp",
    highlights: [
      "Fine sea-salt polish",
      "Mineral botanical wrap",
      "Rain-shower rinse",
    ],
  },
  {
    id: "ocean-calm-facial",
    slug: "ocean-calm-facial",
    name: "Ocean Calm Facial",
    subtitle: "Hydrating coastal skincare",
    description:
      "A soothing facial using marine extracts and cool stone massage to refresh sun-warmed skin.",
    durationMinutes: 60,
    priceCents: 15500,
    image: "/images/spa/wellness-pavilion.webp",
    highlights: [
      "Marine hydration complex",
      "Cooling stone facial massage",
      "Gentle botanical mist",
    ],
  },
  {
    id: "couples-relaxation",
    slug: "couples-relaxation-experience",
    name: "Couples Relaxation Experience",
    subtitle: "Shared sanctuary in a private garden suite",
    description:
      "Side-by-side signature massages in our private garden pavilion, followed by a warm floral bath.",
    durationMinutes: 120,
    priceCents: 34000,
    image: "/images/spa/yoga-ocean.webp",
    highlights: [
      "Private garden spa suite",
      "Side-by-side 75-minute massage",
      "Warm botanical soaking bath",
    ],
  },
];

export function getSpaBySlug(slug: string): SpaTreatment | undefined {
  return SPA_TREATMENTS.find((s) => s.slug === slug);
}
