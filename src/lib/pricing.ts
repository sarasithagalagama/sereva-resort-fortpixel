import {
  NightlyBreakdownItem,
  ReservationPricing,
  RoomCategory,
} from "@/types/resort";
import { STAY_ADDONS } from "@/data/addons";
import { SPECIAL_OFFERS } from "@/data/offers";
import {
  formatDisplayDate,
  getNightDates,
  isWeekendDate,
} from "@/lib/date";

function isDateInSeason(dateIso: string, startMmDd: string, endMmDd: string): boolean {
  const mmdd = dateIso.slice(5); // "MM-DD"
  if (startMmDd <= endMmDd) {
    return mmdd >= startMmDd && mmdd <= endMmDd;
  }
  // Wraps around year end (e.g. 12-15 to 02-28)
  return mmdd >= startMmDd || mmdd <= endMmDd;
}

export function calculateReservationPricing(params: {
  room: RoomCategory;
  checkIn: string;
  checkOut: string;
  roomQuantity: number;
  adults: number;
  children: number;
  addOnIds?: string[];
  offerSlug?: string;
}): ReservationPricing {
  const {
    room,
    checkIn,
    checkOut,
    roomQuantity,
    adults,
    children,
    addOnIds = [],
    offerSlug,
  } = params;

  const nightDates = getNightDates(checkIn, checkOut);
  const nights = nightDates.length;
  const totalGuests = adults + children;

  const nightlyBreakdown: NightlyBreakdownItem[] = nightDates.map((dateIso) => {
    const weekend = isWeekendDate(dateIso);
    const season = room.seasonalRates.find((s) =>
      isDateInSeason(dateIso, s.startMonthDay, s.endMonthDay)
    );

    let multiplier = 1;
    if (weekend) multiplier *= room.weekendMultiplier;
    if (season) multiplier *= season.multiplier;

    const adjustedCents = Math.round(room.baseNightlyRateCents * multiplier);

    return {
      date: dateIso,
      label: formatDisplayDate(dateIso),
      baseCents: room.baseNightlyRateCents,
      adjustedCents,
      isWeekend: weekend,
      seasonLabel: season?.label,
    };
  });

  const singleRoomSubtotalCents = nightlyBreakdown.reduce(
    (sum, n) => sum + n.adjustedCents,
    0
  );
  const accommodationSubtotalCents = singleRoomSubtotalCents * roomQuantity;

  const addOnsSubtotalCents = addOnIds.reduce((sum, id) => {
    const addon = STAY_ADDONS.find((a) => a.id === id);
    if (!addon) return sum;
    if (addon.pricingUnit === "per-person") {
      return sum + addon.priceCents * totalGuests;
    }
    if (addon.pricingUnit === "per-night") {
      return sum + addon.priceCents * nights;
    }
    return sum + addon.priceCents;
  }, 0);

  let discountCents = 0;
  let discountLabel: string | undefined;

  const selectedOffer = offerSlug
    ? SPECIAL_OFFERS.find((o) => o.slug === offerSlug)
    : undefined;

  if (selectedOffer) {
    if (
      selectedOffer.discountPercent &&
      (!selectedOffer.minNights || nights >= selectedOffer.minNights)
    ) {
      discountCents = Math.round(
        accommodationSubtotalCents * (selectedOffer.discountPercent / 100)
      );
      discountLabel = `${selectedOffer.title} (${selectedOffer.discountPercent}% off)`;
    } else if (
      selectedOffer.packageBonusCents &&
      (!selectedOffer.minNights || nights >= selectedOffer.minNights)
    ) {
      discountCents = Math.min(
        selectedOffer.packageBonusCents,
        accommodationSubtotalCents
      );
      discountLabel = `${selectedOffer.title} Credit`;
    }
  } else if (nights >= 5) {
    // Automatic Extended Escape 10% savings
    discountCents = Math.round(accommodationSubtotalCents * 0.1);
    discountLabel = "The Extended Escape (10% off 5+ nights)";
  }

  const taxableBase = Math.max(
    0,
    accommodationSubtotalCents - discountCents + addOnsSubtotalCents
  );
  const taxesAndFeesCents = Math.round(taxableBase * 0.12);
  const totalCents = taxableBase + taxesAndFeesCents;

  return {
    nights,
    roomQuantity,
    nightlyBreakdown,
    accommodationSubtotalCents,
    addOnsSubtotalCents,
    discountCents,
    discountLabel,
    taxesAndFeesCents,
    totalCents,
  };
}
