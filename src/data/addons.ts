import { StayAddOn } from "@/types/resort";

export const STAY_ADDONS: StayAddOn[] = [
  {
    id: "addon-breakfast",
    name: "In-Villa Floating Breakfast",
    description: "Artisanal morning spread delivered to your terrace or pool.",
    priceCents: 4500,
    pricingUnit: "per-person",
    category: "dining",
  },
  {
    id: "addon-private-dining",
    name: "Private Candlelit Beach Dining",
    description: "Four-course seasonal tasting menu by the shoreline.",
    priceCents: 16000,
    pricingUnit: "per-stay",
    category: "dining",
  },
  {
    id: "addon-spa-ritual",
    name: "Sereva Signature Spa Ritual",
    description: "90-minute botanical compress and full-body massage.",
    priceCents: 19500,
    pricingUnit: "per-person",
    category: "spa",
  },
  {
    id: "addon-transfer",
    name: "Private Chauffeur Transfer Preview",
    description: "Round-trip coastal transfer in a quiet luxury vehicle.",
    priceCents: 11000,
    pricingUnit: "per-stay",
    category: "transfer",
  },
  {
    id: "addon-romance",
    name: "Romantic Arrival Arrangement",
    description: "Tropical florals, chilled botanicals, and evening turndown.",
    priceCents: 8500,
    pricingUnit: "per-stay",
    category: "romance",
  },
];
