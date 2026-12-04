import { RoomCategory } from "@/types/resort";
import { getNightDates, getNightsBetween, getTodayISO } from "@/lib/date";

export interface AvailabilityResult {
  available: boolean;
  availableUnits: number;
  nights: number;
  reason?: string;
}

/**
 * Deterministic illustrative occupancy generator.
 * Produces consistent booked-unit counts for a given room + date without randomness.
 */
function getDeterministicBookedUnits(roomId: string, dateIso: string, totalUnits: number): number {
  let hash = 0;
  const key = `${roomId}:${dateIso}`;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) % 997;
  }
  // Keep at least 1 unit available most days, occasionally full on peak weekends
  const maxBooked = Math.max(0, totalUnits - 1);
  if (hash % 11 === 0 && totalUnits > 1) {
    return totalUnits; // occasional illustrative sold-out night
  }
  return hash % (maxBooked + 1);
}

export function checkRoomAvailability(
  room: RoomCategory,
  checkIn: string,
  checkOut: string,
  adults: number,
  children: number,
  requestedRooms: number
): AvailabilityResult {
  const today = getTodayISO();
  if (!checkIn || !checkOut || checkIn < today) {
    return {
      available: false,
      availableUnits: 0,
      nights: 0,
      reason: "Please select a valid future check-in date.",
    };
  }

  const nights = getNightsBetween(checkIn, checkOut);
  if (nights <= 0) {
    return {
      available: false,
      availableUnits: 0,
      nights: 0,
      reason: "Check-out must be after check-in.",
    };
  }

  if (nights < room.minStayNights) {
    return {
      available: false,
      availableUnits: 0,
      nights,
      reason: `Minimum stay of ${room.minStayNights} nights required.`,
    };
  }

  const totalGuests = adults + children;
  if (
    adults > room.maxAdults * requestedRooms ||
    children > room.maxChildren * requestedRooms ||
    totalGuests > room.maxTotalGuests * requestedRooms
  ) {
    return {
      available: false,
      availableUnits: 0,
      nights,
      reason: `Exceeds occupancy limit (${room.maxAdults} adults, ${room.maxChildren} children per unit).`,
    };
  }

  const nightDates = getNightDates(checkIn, checkOut);
  let minRemaining = room.totalUnits;

  for (const dateIso of nightDates) {
    const booked = getDeterministicBookedUnits(room.id, dateIso, room.totalUnits);
    const remaining = Math.max(0, room.totalUnits - booked);
    if (remaining < minRemaining) {
      minRemaining = remaining;
    }
  }

  if (minRemaining < requestedRooms) {
    return {
      available: false,
      availableUnits: minRemaining,
      nights,
      reason:
        minRemaining === 0
          ? "No units available for selected dates (illustrative)."
          : `Only ${minRemaining} unit${minRemaining > 1 ? "s" : ""} available for selected dates.`,
    };
  }

  return {
    available: true,
    availableUnits: minRemaining,
    nights,
  };
}
