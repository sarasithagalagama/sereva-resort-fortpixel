import { DiningVenue } from "@/types/resort";

export const DINING_VENUES: DiningVenue[] = [
  {
    id: "signature-restaurant",
    slug: "signature-restaurant",
    name: "Kora — Signature Restaurant",
    subtitle: "Coastal gastronomy at sunset",
    description:
      "Overlooking the infinity pool and open sea, Kora celebrates seasonal coastal ingredients, wood-fired seafood, and unhurried evening dining.",
    hours: "Dinner: 6:00 PM – 10:30 PM",
    dressCode: "Resort Elegant",
    image: "/images/dining/signature-restaurant.webp",
    highlights: [
      "Open-air oceanfront terrace",
      "Seasonal tasting & à la carte menus",
      "Curated botanical & cellar pairings",
    ],
    sampleMenu: [
      {
        course: "First Light",
        items: [
          {
            name: "Charred Reef Octopus",
            description: "Fennel pollen, preserved citrus, olive oil",
            priceUsd: 24,
          },
          {
            name: "Heirloom Tomato & Burrata",
            description: "Garden basil, aged balsamic, sea salt",
            priceUsd: 21,
          },
        ],
      },
      {
        course: "From the Hearth",
        items: [
          {
            name: "Line-Caught Sea Bass",
            description: "Saffron broth, braised leek, wild herbs",
            priceUsd: 42,
          },
          {
            name: "Dry-Aged Tenderloin",
            description: "Roasted shallot, black peppercorn jus",
            priceUsd: 48,
          },
        ],
      },
    ],
  },
  {
    id: "oceanfront-breakfast",
    slug: "oceanfront-breakfast",
    name: "The Morning Pavilion",
    subtitle: "Oceanfront breakfast & artisan bakery",
    description:
      "Begin each morning beside the water with warm pastries, tropical fruit, single-origin coffee, and made-to-order coastal plates.",
    hours: "Breakfast: 7:00 AM – 11:00 AM",
    dressCode: "Resort Casual",
    image: "/images/dining/oceanfront-breakfast.webp",
    highlights: [
      "Included with every stay",
      "Freshly pressed botanical juices",
      "Shaded sea-breeze seating",
    ],
    sampleMenu: [
      {
        course: "Morning Classics",
        items: [
          {
            name: "Sereva Coastal Benedict",
            description: "Poached eggs, brioche, citrus hollandaise",
            priceUsd: 22,
          },
          {
            name: "Tropical Fruit & Chia Bowl",
            description: "Toasted coconut, mango, passionfruit",
            priceUsd: 18,
          },
        ],
      },
    ],
  },
  {
    id: "poolside-lounge",
    slug: "poolside-lounge",
    name: "Solis Poolside Lounge",
    subtitle: "Sun-drenched plates & sunset cocktails",
    description:
      "Light Mediterranean-inspired lunches, chilled crudo, and botanical cocktails served beside the main infinity pool.",
    hours: "All Day: 11:00 AM – 8:00 PM",
    dressCode: "Poolside Chic",
    image: "/images/dining/poolside-lounge.webp",
    highlights: [
      "Crafted sunset aperitifs",
      "Light coastal salads & flatbreads",
      "Cabana service",
    ],
    sampleMenu: [
      {
        course: "Poolside Plates",
        items: [
          {
            name: "Yellowfin Tuna Crudo",
            description: "Yuzu dressing, avocado, crisp shallots",
            priceUsd: 24,
          },
          {
            name: "Wood-Fired Herb Flatbread",
            description: "Whipped ricotta, rosemary, sea salt",
            priceUsd: 19,
          },
        ],
      },
    ],
  },
  {
    id: "private-dining",
    slug: "private-dining",
    name: "Private Oceanfront Dining",
    subtitle: "Bespoke candlelit tables by the sea",
    description:
      "An intimate four-course dinner set on a secluded beach terrace or your private villa deck, tailored to your evening.",
    hours: "By Reservation: 6:30 PM – 10:00 PM",
    dressCode: "Resort Elegant",
    image: "/images/dining/private-dining.webp",
    highlights: [
      "Dedicated server & sommelier",
      "Custom four-course menu",
      "Candlelit shoreline setting",
    ],
    sampleMenu: [
      {
        course: "Private Tasting",
        items: [
          {
            name: "Four-Course Coastal Tasting",
            description: "Curated seasonal progression for two",
            priceUsd: 160,
          },
        ],
      },
    ],
  },
];

export function getDiningBySlug(slug: string): DiningVenue | undefined {
  return DINING_VENUES.find((d) => d.slug === slug);
}
