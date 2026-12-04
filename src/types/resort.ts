export interface RoomImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface RoomSeasonalRate {
  label: string;
  startMonthDay: string; // MM-DD
  endMonthDay: string;   // MM-DD
  multiplier: number;
}

export interface RoomCategory {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  overview: string;
  sizeSqm: number;
  maxAdults: number;
  maxChildren: number;
  maxTotalGuests: number;
  bedConfiguration: string;
  viewType: "Garden" | "Ocean" | "Oceanfront";
  hasPrivatePool: boolean;
  isFamilyFriendly: boolean;
  baseNightlyRateCents: number;
  weekendMultiplier: number;
  seasonalRates: RoomSeasonalRate[];
  totalUnits: number;
  minStayNights: number;
  images: RoomImage[];
  amenities: string[];
  includedServices: string[];
  policies: string[];
  relatedSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export interface DiningVenue {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  hours: string;
  dressCode: string;
  image: string;
  highlights: string[];
  sampleMenu: {
    course: string;
    items: { name: string; description: string; priceUsd: number }[];
  }[];
}

export interface SpaTreatment {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  durationMinutes: number;
  priceCents: number;
  image: string;
  highlights: string[];
}

export interface ResortExperience {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  priceCents: number;
  pricingUnit: "per-person" | "per-stay";
  maxGuests?: number;
  image: string;
  highlights: string[];
}

export interface SpecialOffer {
  id: string;
  slug: string;
  title: string;
  badge: string;
  summary: string;
  description: string;
  discountPercent?: number;
  minNights?: number;
  packageBonusCents?: number;
  image: string;
  inclusions: string[];
  terms: string[];
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  publishedLabel: string;
  excerpt: string;
  image: string;
  content: string[];
  relatedRoomSlug: string;
  relatedExperienceSlug: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category:
    | "Architecture"
    | "Rooms & Suites"
    | "Pool & Beach"
    | "Dining"
    | "Spa & Wellness"
    | "Experiences";
}

export interface StayAddOn {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  pricingUnit: "per-person" | "per-stay" | "per-night";
  category: "dining" | "spa" | "transfer" | "romance";
}

export interface NightlyBreakdownItem {
  date: string;
  label: string;
  baseCents: number;
  adjustedCents: number;
  isWeekend: boolean;
  seasonLabel?: string;
}

export interface ReservationPricing {
  nights: number;
  roomQuantity: number;
  nightlyBreakdown: NightlyBreakdownItem[];
  accommodationSubtotalCents: number;
  addOnsSubtotalCents: number;
  discountCents: number;
  discountLabel?: string;
  taxesAndFeesCents: number;
  totalCents: number;
}

export interface SavedStayPreview {
  reference: string;
  createdAt: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
  roomSlug: string;
  roomName: string;
  addOnIds: string[];
  offerSlug?: string;
  pricing: ReservationPricing;
  itineraryNotes: { day: number; note: string }[];
}
