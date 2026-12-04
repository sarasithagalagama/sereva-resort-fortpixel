"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { FloatingSearchBar } from "@/components/availability/FloatingSearchBar";
import { ResortImage } from "@/components/ui/ResortImage";
import { ROOMS, getRoomBySlug } from "@/data/rooms";
import { STAY_ADDONS } from "@/data/addons";
import { SPECIAL_OFFERS } from "@/data/offers";
import { useBookingStore } from "@/store/useBookingStore";
import { checkRoomAvailability } from "@/lib/availability";
import { calculateReservationPricing } from "@/lib/pricing";
import { formatDisplayDate, formatUsdFromCents } from "@/lib/date";

const STEPS = [
  "01 Your Stay",
  "02 Accommodation",
  "03 Personalize",
  "04 Guest Details",
  "05 Review",
];

function BookingFlowContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roomParam = searchParams.get("room");
  const offerParam = searchParams.get("offer");

  const {
    search,
    selectedRoomSlug,
    setSelectedRoomSlug,
    selectedAddOnIds,
    toggleAddOn,
    selectedOfferSlug,
    setSelectedOfferSlug,
    savePreview,
  } = useBookingStore();

  const [step, setStep] = useState<number>(1);
  // Guest details kept strictly in component state (never persisted to localStorage)
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  useEffect(() => {
    if (roomParam && getRoomBySlug(roomParam)) {
      setSelectedRoomSlug(roomParam);
      setStep(2);
    }
    if (offerParam) {
      setSelectedOfferSlug(offerParam);
    }
  }, [roomParam, offerParam, setSelectedRoomSlug, setSelectedOfferSlug]);

  const activeRoom =
    (selectedRoomSlug ? getRoomBySlug(selectedRoomSlug) : undefined) || ROOMS[0];

  const pricing = calculateReservationPricing({
    room: activeRoom,
    checkIn: search.checkIn,
    checkOut: search.checkOut,
    roomQuantity: search.rooms,
    adults: search.adults,
    children: search.children,
    addOnIds: selectedAddOnIds,
    offerSlug: selectedOfferSlug || undefined,
  });

  const handleUseSampleDetails = () => {
    setGuestName("Elena Vance");
    setGuestEmail("elena.vance@example.com");
    setSpecialRequests("Quiet room away from main walkways, late afternoon arrival.");
  };

  const handleConfirmPreview = () => {
    const ref = `SRV-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    savePreview({
      reference: ref,
      createdAt: new Date().toISOString(),
      checkIn: search.checkIn,
      checkOut: search.checkOut,
      adults: search.adults,
      children: search.children,
      rooms: search.rooms,
      roomSlug: activeRoom.slug,
      roomName: activeRoom.name,
      addOnIds: selectedAddOnIds,
      offerSlug: selectedOfferSlug || undefined,
      pricing,
      itineraryNotes: [],
    });
    router.push(`/booking-confirmation?ref=${ref}`);
  };

  return (
    <div className="sereva-container py-10 md:py-16">
      <div className="mb-8">
        <p className="editorial-label text-[#073C3D] mb-2">
          Reservation Preview
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-[#172B2C]">
          Plan Your Sereva Stay
        </h1>
        <p className="text-xs text-[#657370] mt-2">
          Portfolio demonstration: no real hotel reservation is created and no
          payment is collected.
        </p>
      </div>

      {/* Stepper */}
      <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-[#E3E0D7]">
        {STEPS.map((label, idx) => {
          const stepNum = idx + 1;
          const active = step === stepNum;
          const completed = step > stepNum;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setStep(stepNum)}
              className={`px-4 py-2 rounded-sm text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-[#073C3D] text-white"
                  : completed
                  ? "bg-[#E8D9B9] text-[#073C3D]"
                  : "bg-white border border-[#E3E0D7] text-[#657370]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Step 01: Your Stay */}
      {step === 1 && (
        <div className="space-y-6">
          <h2 className="font-serif text-3xl text-[#172B2C]">
            Step 01 — Select Your Dates &amp; Guests
          </h2>
          <FloatingSearchBar variant="inline" />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-6 py-3 rounded-sm cursor-pointer"
            >
              <span>Continue to Accommodation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 02: Choose Accommodation */}
      {step === 2 && (
        <div className="space-y-6">
          <h2 className="font-serif text-3xl text-[#172B2C]">
            Step 02 — Choose Accommodation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROOMS.map((room) => {
              const avail = checkRoomAvailability(
                room,
                search.checkIn,
                search.checkOut,
                search.adults,
                search.children,
                search.rooms
              );
              const isSelected = activeRoom.slug === room.slug;
              return (
                <div
                  key={room.id}
                  className={`bg-white border rounded-sm overflow-hidden flex flex-col ${
                    isSelected
                      ? "border-[#073C3D] ring-2 ring-[#D5B373]"
                      : "border-[#E3E0D7]"
                  }`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResortImage
                      src={room.images[0].src}
                      alt={room.images[0].alt}
                      tone="teal"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl text-[#172B2C]">
                        {room.name}
                      </h3>
                      <p className="text-xs text-[#657370] mt-1">
                        {room.sizeSqm} m² · Up to {room.maxTotalGuests} guests
                      </p>
                      <p className="text-xs mt-2 font-medium text-[#073C3D]">
                        {avail.available
                          ? `${avail.availableUnits} units available`
                          : avail.reason}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E3E0D7] flex items-center justify-between">
                      <span className="font-serif text-xl text-[#073C3D]">
                        {formatUsdFromCents(room.baseNightlyRateCents)}/night
                      </span>
                      <button
                        type="button"
                        disabled={!avail.available}
                        onClick={() => setSelectedRoomSlug(room.slug)}
                        className={`px-4 py-2 rounded-sm text-xs font-semibold cursor-pointer ${
                          isSelected
                            ? "bg-[#073C3D] text-white"
                            : "bg-[#D5B373] text-[#073C3D] disabled:opacity-40"
                        }`}
                      >
                        {isSelected ? "Selected" : "Select"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 border border-[#073C3D] text-[#073C3D] text-sm font-semibold px-5 py-3 rounded-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] text-sm font-semibold px-6 py-3 rounded-sm cursor-pointer"
            >
              <span>Personalize Your Stay</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 03: Personalize Your Stay */}
      {step === 3 && (
        <div className="space-y-8">
          <div>
            <h2 className="font-serif text-3xl text-[#172B2C]">
              Step 03 — Personalize Your Stay
            </h2>
            <p className="text-sm text-[#657370] mt-1">
              Optional illustrative additions. No actual services are arranged.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STAY_ADDONS.map((addon) => {
              const checked = selectedAddOnIds.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddOn(addon.id)}
                  className={`text-left p-5 rounded-sm border transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                    checked
                      ? "bg-[#073C3D] text-white border-[#073C3D]"
                      : "bg-white text-[#172B2C] border-[#E3E0D7] hover:border-[#073C3D]"
                  }`}
                >
                  <div>
                    <h3 className="font-serif text-xl">{addon.name}</h3>
                    <p
                      className={`text-xs mt-1 ${
                        checked ? "text-[#F7F5EE]/80" : "text-[#657370]"
                      }`}
                    >
                      {addon.description}
                    </p>
                    <p
                      className={`text-xs font-semibold mt-2 ${
                        checked ? "text-[#E8D9B9]" : "text-[#073C3D]"
                      }`}
                    >
                      {formatUsdFromCents(addon.priceCents)} ({addon.pricingUnit})
                    </p>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-sm flex items-center justify-center shrink-0 ${
                      checked
                        ? "bg-[#D5B373] text-[#073C3D]"
                        : "border border-[#E3E0D7]"
                    }`}
                  >
                    {checked && <Check className="w-4 h-4" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Optional Offer Selection */}
          <div className="bg-white border border-[#E3E0D7] rounded-sm p-6">
            <h3 className="font-serif text-2xl text-[#172B2C] mb-3">
              Apply a Special Offer (Optional)
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedOfferSlug(null)}
                className={`px-4 py-2 rounded-sm text-xs font-semibold cursor-pointer ${
                  !selectedOfferSlug
                    ? "bg-[#073C3D] text-white"
                    : "bg-[#F7F5EE] text-[#172B2C]"
                }`}
              >
                Automatic Best Rate
              </button>
              {SPECIAL_OFFERS.map((offer) => (
                <button
                  key={offer.id}
                  type="button"
                  onClick={() => setSelectedOfferSlug(offer.slug)}
                  className={`px-4 py-2 rounded-sm text-xs font-semibold cursor-pointer ${
                    selectedOfferSlug === offer.slug
                      ? "bg-[#073C3D] text-white"
                      : "bg-[#F7F5EE] text-[#172B2C]"
                  }`}
                >
                  {offer.title}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 border border-[#073C3D] text-[#073C3D] text-sm font-semibold px-5 py-3 rounded-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="inline-flex items-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] text-sm font-semibold px-6 py-3 rounded-sm cursor-pointer"
            >
              <span>Guest Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 04: Guest Details */}
      {step === 4 && (
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl text-[#172B2C]">
                Step 04 — Guest Details
              </h2>
              <p className="text-xs text-[#657370] mt-1">
                Optional demonstration fields. Not transmitted or stored in
                localStorage.
              </p>
            </div>
            <button
              type="button"
              onClick={handleUseSampleDetails}
              className="inline-flex items-center gap-1.5 bg-[#E8D9B9] text-[#073C3D] text-xs font-semibold px-3.5 py-2 rounded-sm cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Use Sample Details
            </button>
          </div>

          <div className="bg-white border border-[#E3E0D7] rounded-sm p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#172B2C] mb-1">
                Guest Name (Optional)
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Elena Vance"
                className="w-full border border-[#E3E0D7] rounded-sm px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B2C] mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="e.g. elena@example.com"
                className="w-full border border-[#E3E0D7] rounded-sm px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B2C] mb-1">
                Special Preferences (Optional)
              </label>
              <textarea
                rows={3}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Any preferences for your stay..."
                className="w-full border border-[#E3E0D7] rounded-sm px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 border border-[#073C3D] text-[#073C3D] text-sm font-semibold px-5 py-3 rounded-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(5)}
              className="inline-flex items-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] text-sm font-semibold px-6 py-3 rounded-sm cursor-pointer"
            >
              <span>Review Reservation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 05: Review Your Reservation */}
      {step === 5 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl text-[#172B2C]">
              Step 05 — Review Your Reservation
            </h2>

            <div className="bg-white border border-[#E3E0D7] rounded-sm p-6 space-y-4">
              <div className="flex justify-between items-start border-b border-[#E3E0D7] pb-4">
                <div>
                  <p className="editorial-label text-[#073C3D]">Accommodation</p>
                  <h3 className="font-serif text-2xl text-[#172B2C] mt-1">
                    {activeRoom.name}
                  </h3>
                  <p className="text-xs text-[#657370] mt-1">
                    {formatDisplayDate(search.checkIn)} –{" "}
                    {formatDisplayDate(search.checkOut)} ({pricing.nights} nights) ·{" "}
                    {search.rooms} {search.rooms === 1 ? "room" : "rooms"} ·{" "}
                    {search.adults} adults
                    {search.children > 0 ? `, ${search.children} children` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-semibold text-[#073C3D] underline cursor-pointer"
                >
                  Edit
                </button>
              </div>

              {/* Itemized Nightly Breakdown */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#657370] mb-2">
                  Nightly Rate Breakdown (per room)
                </h4>
                <div className="space-y-1.5 text-xs">
                  {pricing.nightlyBreakdown.map((night) => (
                    <div
                      key={night.date}
                      className="flex justify-between text-[#172B2C]"
                    >
                      <span>
                        {night.label}
                        {night.isWeekend ? " (Weekend)" : ""}
                        {night.seasonLabel ? ` · ${night.seasonLabel}` : ""}
                      </span>
                      <span>{formatUsdFromCents(night.adjustedCents)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {guestName && (
                <div className="border-t border-[#E3E0D7] pt-3 text-xs text-[#657370]">
                  Guest Preview: <strong className="text-[#172B2C]">{guestName}</strong>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setStep(4)}
              className="inline-flex items-center gap-2 border border-[#073C3D] text-[#073C3D] text-sm font-semibold px-5 py-3 rounded-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#073C3D] text-white rounded-sm p-6 space-y-4">
              <h3 className="font-serif text-2xl">Estimated Summary</h3>
              <div className="space-y-2 text-sm border-t border-white/10 pt-4">
                <div className="flex justify-between">
                  <span>Accommodation</span>
                  <span>
                    {formatUsdFromCents(pricing.accommodationSubtotalCents)}
                  </span>
                </div>
                {pricing.addOnsSubtotalCents > 0 && (
                  <div className="flex justify-between">
                    <span>Optional Additions</span>
                    <span>
                      {formatUsdFromCents(pricing.addOnsSubtotalCents)}
                    </span>
                  </div>
                )}
                {pricing.discountCents > 0 && (
                  <div className="flex justify-between text-[#E8D9B9]">
                    <span>{pricing.discountLabel}</span>
                    <span>-{formatUsdFromCents(pricing.discountCents)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Illustrative Taxes &amp; Fees (12%)</span>
                  <span>{formatUsdFromCents(pricing.taxesAndFeesCents)}</span>
                </div>
                <div className="flex justify-between font-serif text-2xl pt-3 border-t border-white/10">
                  <span>Estimated Total</span>
                  <span>{formatUsdFromCents(pricing.totalCents)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmPreview}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm py-3.5 px-5 rounded-sm transition-colors cursor-pointer"
              >
                <span>Preview Reservation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-[#F7F5EE]/75 text-center">
                No actual hotel reservation will be created and no payment will
                be collected.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookingPage() {
  return (
    <PageShell>
      <Suspense
        fallback={
          <div className="sereva-container py-16 text-sm text-[#657370]">
            Loading reservation planner...
          </div>
        }
      >
        <BookingFlowContent />
      </Suspense>
    </PageShell>
  );
}
