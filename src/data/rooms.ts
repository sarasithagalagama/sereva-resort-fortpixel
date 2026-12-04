import { RoomCategory } from "@/types/resort";

const DEFAULT_SEASONAL_RATES = [
  {
    label: "Peak Coastal Season",
    startMonthDay: "12-15",
    endMonthDay: "02-28",
    multiplier: 1.2,
  },
  {
    label: "Golden Summer",
    startMonthDay: "06-15",
    endMonthDay: "08-31",
    multiplier: 1.12,
  },
];

export const ROOMS: RoomCategory[] = [
  {
    id: "deluxe-garden",
    slug: "deluxe-garden-room",
    name: "Deluxe Garden Room",
    tagline: "Quiet sanctuary framed by tropical foliage",
    description:
      "Tucked among frangipani and palms, the Deluxe Garden Room pairs warm timber interiors with a private garden terrace.",
    overview:
      "Designed for unhurried mornings and restful evenings, the Deluxe Garden Room offers 38 m² of calm architectural proportion. Natural stone, soft linen, and floor-to-ceiling sliding glass open onto a shaded garden terrace.",
    sizeSqm: 38,
    maxAdults: 2,
    maxChildren: 0,
    maxTotalGuests: 2,
    bedConfiguration: "1 King-size bed",
    viewType: "Garden",
    hasPrivatePool: false,
    isFamilyFriendly: false,
    baseNightlyRateCents: 18000,
    weekendMultiplier: 1.15,
    seasonalRates: DEFAULT_SEASONAL_RATES,
    totalUnits: 6,
    minStayNights: 1,
    images: [
      {
        src: "/images/rooms/deluxe-garden/main.webp",
        alt: "Deluxe Garden Room main bedroom with king bed and warm timber details",
        caption: "King-size bedroom opening to tropical gardens",
      },
      {
        src: "/images/rooms/deluxe-garden/angle-2.webp",
        alt: "Deluxe Garden Room seating corner and natural linen textures",
        caption: "Soft linen lounge and warm ambient lighting",
      },
      {
        src: "/images/rooms/deluxe-garden/bathroom.webp",
        alt: "Deluxe Garden Room natural stone bathroom with rain shower",
        caption: "Natural stone rain shower and double vanity",
      },
      {
        src: "/images/rooms/deluxe-garden/terrace.webp",
        alt: "Deluxe Garden Room private garden terrace with lounge chairs",
        caption: "Private garden terrace surrounded by palms",
      },
    ],
    amenities: [
      "Private garden terrace",
      "King-size bed with organic linen",
      "Rain shower & stone vanity",
      "Artisanal tea & espresso bar",
      "High-speed Wi-Fi",
      "Climate control & ceiling fan",
    ],
    includedServices: [
      "Daily oceanfront breakfast for two",
      "Welcome botanical refreshment",
      "Access to infinity pool & fitness pavilion",
      "Evening turndown service",
    ],
    policies: [
      "Illustrative check-in from 3:00 PM; check-out until 12:00 PM.",
      "Maximum occupancy: 2 adults.",
      "Non-smoking interior.",
    ],
    relatedSlugs: ["ocean-view-suite", "honeymoon-retreat"],
    faqs: [
      {
        question: "Does the Deluxe Garden Room include breakfast?",
        answer:
          "Yes, daily oceanfront breakfast for two guests is included in the illustrative nightly rate.",
      },
      {
        question: "Can an extra bed be added?",
        answer:
          "The Deluxe Garden Room is configured exclusively for up to 2 adults to preserve space and comfort.",
      },
    ],
  },
  {
    id: "ocean-suite",
    slug: "ocean-view-suite",
    name: "Ocean View Suite",
    tagline: "Elevated horizons and sunlit coastal living",
    description:
      "Expansive ocean views, a separate sitting area, and a wide balcony designed for watching the tide and sunset.",
    overview:
      "At 55 m², the Ocean View Suite elevates the coastal experience with uninterrupted sea vistas. Warm teak cabinetry, woven accents, and a deep soaking tub create an effortless sense of calm.",
    sizeSqm: 55,
    maxAdults: 2,
    maxChildren: 1,
    maxTotalGuests: 3,
    bedConfiguration: "1 King-size bed",
    viewType: "Ocean",
    hasPrivatePool: false,
    isFamilyFriendly: true,
    baseNightlyRateCents: 26000,
    weekendMultiplier: 1.15,
    seasonalRates: DEFAULT_SEASONAL_RATES,
    totalUnits: 5,
    minStayNights: 1,
    images: [
      {
        src: "/images/rooms/ocean-suite/main.webp",
        alt: "Ocean View Suite bedroom overlooking the sea",
        caption: "King-size suite with panoramic ocean horizon",
      },
      {
        src: "/images/rooms/ocean-suite/angle-2.webp",
        alt: "Ocean View Suite living area with coastal timber furniture",
        caption: "Sunlit sitting area and writing desk",
      },
      {
        src: "/images/rooms/ocean-suite/bathroom.webp",
        alt: "Ocean View Suite bathroom with freestanding soaking tub",
        caption: "Freestanding stone soaking tub",
      },
      {
        src: "/images/rooms/ocean-suite/balcony.webp",
        alt: "Ocean View Suite private balcony at golden hour",
        caption: "Ocean-facing balcony with daybed",
      },
    ],
    amenities: [
      "Ocean-facing balcony with daybed",
      "Freestanding soaking tub & rain shower",
      "Separate lounge area",
      "King-size bed with premium linen",
      "Curated minibar & espresso station",
      "High-speed Wi-Fi",
    ],
    includedServices: [
      "Daily oceanfront breakfast",
      "Morning yoga session access",
      "Access to infinity pool & wellness pavilion",
      "Evening turndown service",
    ],
    policies: [
      "Illustrative check-in from 3:00 PM; check-out until 12:00 PM.",
      "Maximum occupancy: 2 adults and 1 child.",
    ],
    relatedSlugs: ["private-pool-villa", "deluxe-garden-room"],
    faqs: [
      {
        question: "Is the Ocean View Suite suitable for a small family?",
        answer:
          "Yes, it accommodates up to 2 adults and 1 child with a convertible lounge daybed.",
      },
    ],
  },
  {
    id: "pool-villa",
    slug: "private-pool-villa",
    name: "Private Pool Villa",
    tagline: "Secluded indoor-outdoor living with your own infinity pool",
    description:
      "A 110 m² private sanctuary featuring a personal infinity pool, shaded outdoor dining pavilion, and direct garden privacy.",
    overview:
      "Designed for guests who value complete privacy, the Private Pool Villa blurs the line between architecture and nature. Step from your king bedroom directly onto a timber pool deck overlooking tropical greenery and the sea beyond.",
    sizeSqm: 110,
    maxAdults: 2,
    maxChildren: 1,
    maxTotalGuests: 3,
    bedConfiguration: "1 King-size bed",
    viewType: "Oceanfront",
    hasPrivatePool: true,
    isFamilyFriendly: false,
    baseNightlyRateCents: 42000,
    weekendMultiplier: 1.15,
    seasonalRates: DEFAULT_SEASONAL_RATES,
    totalUnits: 4,
    minStayNights: 2,
    images: [
      {
        src: "/images/rooms/pool-villa/main.webp",
        alt: "Private Pool Villa bedroom opening onto private infinity pool",
        caption: "Seamless indoor-outdoor villa bedroom",
      },
      {
        src: "/images/rooms/pool-villa/pool.webp",
        alt: "Private Pool Villa infinity pool at sunset",
        caption: "Private infinity pool and timber sun deck",
      },
      {
        src: "/images/rooms/pool-villa/bathroom.webp",
        alt: "Private Pool Villa indoor-outdoor stone bathroom",
        caption: "Garden-view soaking tub and outdoor shower",
      },
      {
        src: "/images/rooms/pool-villa/terrace.webp",
        alt: "Private Pool Villa shaded outdoor living pavilion",
        caption: "Shaded outdoor lounge and dining pavilion",
      },
    ],
    amenities: [
      "Private infinity pool",
      "Outdoor living & dining pavilion",
      "Indoor-outdoor stone bathroom",
      "King-size canopy bed",
      "Dedicated villa host service",
      "Bose sound system & high-speed Wi-Fi",
    ],
    includedServices: [
      "Daily breakfast served in-villa or oceanfront",
      "Welcome chilled sparkling botanicals",
      "Priority dining & spa reservations",
      "Evening turndown service",
    ],
    policies: [
      "Minimum stay: 2 nights.",
      "Maximum occupancy: 2 adults and 1 child.",
    ],
    relatedSlugs: ["honeymoon-retreat", "the-sereva-residence"],
    faqs: [
      {
        question: "Is the villa pool heated?",
        answer:
          "The private infinity pool is temperature-balanced year-round for comfortable swimming day and evening.",
      },
    ],
  },
  {
    id: "family-residence",
    slug: "family-residence",
    name: "Family Residence",
    tagline: "Generous two-bedroom space crafted for shared moments",
    description:
      "Thoughtfully proportioned for families, offering two bedrooms, a central living room, and a wide shaded terrace.",
    overview:
      "At 95 m², the Family Residence gives everyone room to unwind. A primary king suite connects via a bright living and dining room to a second twin bedroom, all opening onto a safe, lush garden terrace.",
    sizeSqm: 95,
    maxAdults: 2,
    maxChildren: 2,
    maxTotalGuests: 4,
    bedConfiguration: "1 King-size bed + 2 Twin beds",
    viewType: "Garden",
    hasPrivatePool: false,
    isFamilyFriendly: true,
    baseNightlyRateCents: 34000,
    weekendMultiplier: 1.15,
    seasonalRates: DEFAULT_SEASONAL_RATES,
    totalUnits: 3,
    minStayNights: 2,
    images: [
      {
        src: "/images/rooms/family-residence/main.webp",
        alt: "Family Residence primary bedroom with warm coastal wood",
        caption: "Primary king bedroom",
      },
      {
        src: "/images/rooms/family-residence/living.webp",
        alt: "Family Residence separate living area with natural light",
        caption: "Central family living and dining space",
      },
      {
        src: "/images/rooms/family-residence/bathroom.webp",
        alt: "Family Residence spacious stone bathroom",
        caption: "Dual-vanity family bathroom",
      },
      {
        src: "/images/rooms/family-residence/terrace.webp",
        alt: "Family Residence garden terrace",
        caption: "Expansive ground-level garden terrace",
      },
    ],
    amenities: [
      "Two separate bedrooms (King + Twin)",
      "Central living & dining room",
      "Two full bathrooms",
      "Private garden terrace",
      "Family welcome amenities",
      "High-speed Wi-Fi",
    ],
    includedServices: [
      "Daily oceanfront breakfast for up to 4 guests",
      "Complimentary non-motorized beach activities",
      "Evening turndown service",
    ],
    policies: [
      "Minimum stay: 2 nights.",
      "Maximum occupancy: 2 adults and 2 children.",
    ],
    relatedSlugs: ["ocean-view-suite", "the-sereva-residence"],
    faqs: [
      {
        question: "Are the two bedrooms connected?",
        answer:
          "Yes, both bedrooms open into the shared central living room within the same private residence.",
      },
    ],
  },
  {
    id: "honeymoon-retreat",
    slug: "honeymoon-retreat",
    name: "Honeymoon Retreat",
    tagline: "Intimate coastal architecture for two",
    description:
      "An 80 m² romantic sanctuary featuring an ocean-facing private terrace, deep soaking tub, and curated dining setup.",
    overview:
      "Crafted for quiet celebration, the Honeymoon Retreat frames the sunset from a secluded terrace. Soft linen drapery, warm timber, and an intimate dining alcove set the tone for unforgettable evenings.",
    sizeSqm: 80,
    maxAdults: 2,
    maxChildren: 0,
    maxTotalGuests: 2,
    bedConfiguration: "1 King-size bed",
    viewType: "Oceanfront",
    hasPrivatePool: false,
    isFamilyFriendly: false,
    baseNightlyRateCents: 38000,
    weekendMultiplier: 1.15,
    seasonalRates: DEFAULT_SEASONAL_RATES,
    totalUnits: 3,
    minStayNights: 2,
    images: [
      {
        src: "/images/rooms/honeymoon/main.webp",
        alt: "Honeymoon Retreat bedroom with romantic linen canopy",
        caption: "King-size retreat overlooking the ocean",
      },
      {
        src: "/images/rooms/honeymoon/terrace.webp",
        alt: "Honeymoon Retreat private sunset terrace",
        caption: "Private terrace configured for sunset dining",
      },
      {
        src: "/images/rooms/honeymoon/bathroom.webp",
        alt: "Honeymoon Retreat stone soaking tub",
        caption: "Deep soaking tub with ocean breeze",
      },
    ],
    amenities: [
      "Oceanfront sunset terrace",
      "Romantic dining configuration",
      "Deep stone soaking tub",
      "King-size bed with organic linen",
      "Artisanal bar & wine fridge",
      "High-speed Wi-Fi",
    ],
    includedServices: [
      "Daily breakfast in-suite or oceanfront",
      "Sunset floral & botanical welcome",
      "Priority private dining reservation",
    ],
    policies: [
      "Adults-only sanctuary (maximum 2 adults).",
      "Minimum stay: 2 nights.",
    ],
    relatedSlugs: ["private-pool-villa", "ocean-view-suite"],
    faqs: [
      {
        question: "Can we arrange a private dinner on the terrace?",
        answer:
          "Yes, private terrace dining can be added during Step 03 of your reservation preview.",
      },
    ],
  },
  {
    id: "sereva-residence",
    slug: "the-sereva-residence",
    name: "The Sereva Residence",
    tagline: "Our flagship three-bedroom oceanfront estate",
    description:
      "180 m² of architectural serenity with three bedrooms, a private infinity pool, and panoramic oceanfront living.",
    overview:
      "The pinnacle of SEREVA. Spanning 180 m², The Sereva Residence welcomes up to six guests across three serene bedrooms, an expansive indoor-outdoor salon, a private infinity pool, and uninterrupted ocean horizons.",
    sizeSqm: 180,
    maxAdults: 6,
    maxChildren: 4,
    maxTotalGuests: 6,
    bedConfiguration: "2 King-size beds + 2 Twin beds",
    viewType: "Oceanfront",
    hasPrivatePool: true,
    isFamilyFriendly: true,
    baseNightlyRateCents: 65000,
    weekendMultiplier: 1.15,
    seasonalRates: DEFAULT_SEASONAL_RATES,
    totalUnits: 2,
    minStayNights: 3,
    images: [
      {
        src: "/images/rooms/sereva-residence/main.webp",
        alt: "The Sereva Residence primary oceanfront bedroom",
        caption: "Primary oceanfront master suite",
      },
      {
        src: "/images/rooms/sereva-residence/pool.webp",
        alt: "The Sereva Residence private infinity pool overlooking the sea",
        caption: "Private oceanfront infinity pool",
      },
      {
        src: "/images/rooms/sereva-residence/living.webp",
        alt: "The Sereva Residence expansive ocean-facing living room",
        caption: "Expansive oceanfront living & dining salon",
      },
      {
        src: "/images/rooms/sereva-residence/bathroom.webp",
        alt: "The Sereva Residence master stone bathroom",
        caption: "Master stone bath pavilion",
      },
    ],
    amenities: [
      "Three bedrooms & three bathrooms",
      "Private oceanfront infinity pool",
      "Expansive living & dining salon",
      "Full butler pantry",
      "Private sunset deck",
      "High-speed Wi-Fi",
    ],
    includedServices: [
      "Daily breakfast for up to 6 guests",
      "Dedicated residence host",
      "Complimentary airport transfer preview",
      "Priority spa & dining access",
    ],
    policies: [
      "Minimum stay: 3 nights.",
      "Maximum occupancy: up to 6 guests.",
    ],
    relatedSlugs: ["private-pool-villa", "family-residence"],
    faqs: [
      {
        question: "How many guests can stay in The Sereva Residence?",
        answer:
          "Up to 6 guests total (with flexible adult and child configurations).",
      },
    ],
  },
];

export function getRoomBySlug(slug: string): RoomCategory | undefined {
  return ROOMS.find((r) => r.slug === slug);
}
