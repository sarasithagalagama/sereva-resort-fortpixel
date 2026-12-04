"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Users, Maximize2, BedDouble, ArrowRight } from "lucide-react";
import { RoomCategory } from "@/types/resort";
import { ROOMS } from "@/data/rooms";
import { ResortImage } from "@/components/ui/ResortImage";
import { useBookingStore } from "@/store/useBookingStore";
import { checkRoomAvailability } from "@/lib/availability";
import { calculateReservationPricing } from "@/lib/pricing";
import { addDaysISO, formatUsdFromCents, getTodayISO } from "@/lib/date";

export function RoomDetailClient({ room }: { room: RoomCategory }) {
  const router = useRouter();
  const { search, setSearch, setSelectedRoomSlug } = useBookingStore();
  const [activeImage, setActiveImage] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const today = getTodayISO();

  const availability = checkRoomAvailability(
    room,
    search.checkIn,
    search.checkOut,
    search.adults,
    search.children,
    search.rooms
  );

  const pricing = calculateReservationPricing({
    room,
    checkIn: search.checkIn,
    checkOut: search.checkOut,
    roomQuantity: search.rooms,
    adults: search.adults,
    children: search.children,
  });

  const relatedRooms = ROOMS.filter((r) => room.relatedSlugs.includes(r.slug));

  const handleReserve = () => {
    setSelectedRoomSlug(room.slug);
    router.push(`/booking?room=${room.slug}`);
  };

  return (
    <div className="sereva-container py-10 md:py-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#657370] mb-6">
        <Link href="/" className="hover:text-[#073C3D]">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/rooms" className="hover:text-[#073C3D]">
          Rooms &amp; Suites
        </Link>{" "}
        / <span className="text-[#172B2C] font-medium">{room.name}</span>
      </nav>

      {/* Main Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Gallery + Details */}
        <div className="lg:col-span-8 space-y-10">
          <div>
            <div className="aspect-[16/10] overflow-hidden rounded-sm bg-[#073C3D]">
              <ResortImage
                src={room.images[activeImage]?.src || room.images[0].src}
                alt={room.images[activeImage]?.alt || room.name}
                priority
                tone="teal"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-3 mt-3">
              {room.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[4/3] overflow-hidden rounded-sm border-2 transition-colors cursor-pointer ${
                    activeImage === idx
                      ? "border-[#D5B373]"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <ResortImage
                    src={img.src}
                    alt={img.alt}
                    tone="teal"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Overview */}
          <div className="space-y-4">
            <p className="editorial-label text-[#073C3D]">{room.viewType} View</p>
            <h1 className="font-serif text-4xl md:text-5xl text-[#172B2C]">
              {room.name}
            </h1>
            <div className="flex flex-wrap gap-6 py-3 border-y border-[#E3E0D7] text-sm text-[#172B2C]">
              <span className="inline-flex items-center gap-2">
                <Maximize2 className="w-4 h-4 text-[#073C3D]" />
                {room.sizeSqm} m²
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="w-4 h-4 text-[#073C3D]" />
                Up to {room.maxTotalGuests} guests ({room.maxAdults} adults
                {room.maxChildren > 0 ? `, ${room.maxChildren} children` : ""})
              </span>
              <span className="inline-flex items-center gap-2">
                <BedDouble className="w-4 h-4 text-[#073C3D]" />
                {room.bedConfiguration}
              </span>
            </div>
            <p className="text-base text-[#657370] leading-relaxed">
              {room.overview}
            </p>
          </div>

          {/* Amenities & Included Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-[#E3E0D7] rounded-sm p-6">
              <h2 className="font-serif text-2xl text-[#172B2C] mb-4">
                Suite Features
              </h2>
              <ul className="space-y-2.5">
                {room.amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#657370]"
                  >
                    <Check className="w-4 h-4 text-[#073C3D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E3E0D7] rounded-sm p-6">
              <h2 className="font-serif text-2xl text-[#172B2C] mb-4">
                Included Services
              </h2>
              <ul className="space-y-2.5">
                {room.includedServices.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#657370]"
                  >
                    <Check className="w-4 h-4 text-[#D5B373] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Policies & FAQs */}
          <div className="space-y-6">
            <div className="bg-white border border-[#E3E0D7] rounded-sm p-6">
              <h2 className="font-serif text-2xl text-[#172B2C] mb-3">
                Reservation Policy
              </h2>
              <ul className="space-y-1.5 text-sm text-[#657370]">
                {room.policies.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
            </div>

            {room.faqs.length > 0 && (
              <div className="bg-white border border-[#E3E0D7] rounded-sm p-6 space-y-4">
                <h2 className="font-serif text-2xl text-[#172B2C]">
                  Frequently Asked Questions
                </h2>
                {room.faqs.map((faq) => (
                  <div key={faq.question} className="border-t border-[#E3E0D7] pt-3">
                    <h3 className="text-sm font-semibold text-[#172B2C]">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-[#657370] mt-1">{faq.answer}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Sticky Booking Panel */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-8 bg-[#073C3D] text-white rounded-sm p-6 space-y-5 border border-[#D5B373]/30">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
              <span className="text-xs uppercase tracking-widest text-[#E8D9B9]">
                Starting From
              </span>
              <span className="font-serif text-3xl text-white">
                {formatUsdFromCents(room.baseNightlyRateCents)}
                <span className="text-xs font-sans text-[#E8D9B9]"> / night</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E8D9B9] mb-1">
                  Check-in
                </label>
                <input
                  type="date"
                  min={today}
                  value={search.checkIn}
                  onChange={(e) => {
                    const ci = e.target.value < today ? today : e.target.value;
                    setSearch({
                      checkIn: ci,
                      checkOut:
                        search.checkOut <= ci
                          ? addDaysISO(ci, 1)
                          : search.checkOut,
                    });
                  }}
                  className="w-full bg-[#052D2F] border border-white/15 rounded-sm px-2.5 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E8D9B9] mb-1">
                  Check-out
                </label>
                <input
                  type="date"
                  min={addDaysISO(search.checkIn, 1)}
                  value={search.checkOut}
                  onChange={(e) => setSearch({ checkOut: e.target.value })}
                  className="w-full bg-[#052D2F] border border-white/15 rounded-sm px-2.5 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E8D9B9] mb-1">
                  Adults
                </label>
                <select
                  value={search.adults}
                  onChange={(e) => setSearch({ adults: Number(e.target.value) })}
                  className="w-full bg-[#052D2F] border border-white/15 rounded-sm px-2 py-2 text-xs text-white"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E8D9B9] mb-1">
                  Children
                </label>
                <select
                  value={search.children}
                  onChange={(e) => setSearch({ children: Number(e.target.value) })}
                  className="w-full bg-[#052D2F] border border-white/15 rounded-sm px-2 py-2 text-xs text-white"
                >
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E8D9B9] mb-1">
                  Rooms
                </label>
                <select
                  value={search.rooms}
                  onChange={(e) => setSearch({ rooms: Number(e.target.value) })}
                  className="w-full bg-[#052D2F] border border-white/15 rounded-sm px-2 py-2 text-xs text-white"
                >
                  {[1, 2, 3].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Availability Status */}
            <div className="p-3 bg-[#052D2F] rounded-sm text-xs">
              {!mounted ? (
                <span className="text-[#E8D9B9]">Checking availability...</span>
              ) : availability.available ? (
                <span className="text-[#E8D9B9]">
                  {availability.availableUnits} unit
                  {availability.availableUnits > 1 ? "s" : ""} available for{" "}
                  {availability.nights} night
                  {availability.nights > 1 ? "s" : ""} (illustrative).
                </span>
              ) : (
                <span className="text-amber-300">{availability.reason}</span>
              )}
            </div>

            {/* Price Summary */}
            <div className="space-y-2 text-sm border-t border-white/10 pt-4">
              <div className="flex justify-between text-[#F7F5EE]/80">
                <span>
                  Accommodation ({mounted ? pricing.nights : "—"} nights ×{" "}
                  {mounted ? pricing.roomQuantity : "—"})
                </span>
                <span>
                  {mounted
                    ? formatUsdFromCents(pricing.accommodationSubtotalCents)
                    : "—"}
                </span>
              </div>
              {mounted && pricing.discountCents > 0 && (
                <div className="flex justify-between text-[#E8D9B9]">
                  <span>{pricing.discountLabel}</span>
                  <span>-{formatUsdFromCents(pricing.discountCents)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#F7F5EE]/80">
                <span>Illustrative Taxes &amp; Fees (12%)</span>
                <span>
                  {mounted
                    ? formatUsdFromCents(pricing.taxesAndFeesCents)
                    : "—"}
                </span>
              </div>
              <div className="flex justify-between font-serif text-xl text-white pt-2 border-t border-white/10">
                <span>Estimated Total</span>
                <span>
                  {mounted ? formatUsdFromCents(pricing.totalCents) : "—"}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={!availability.available}
              onClick={handleReserve}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] disabled:opacity-50 disabled:cursor-not-allowed text-[#073C3D] font-semibold text-sm py-3.5 px-5 rounded-sm transition-colors cursor-pointer"
            >
              <span>Reserve Your Stay</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[11px] text-[#F7F5EE]/65 text-center">
              Portfolio demonstration · No real reservation or payment is made.
            </p>
          </div>
        </aside>
      </div>

      {/* Related Rooms */}
      {relatedRooms.length > 0 && (
        <section className="mt-20 pt-12 border-t border-[#E3E0D7]">
          <h2 className="font-serif text-3xl text-[#172B2C] mb-8">
            You May Also Consider
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedRooms.map((rel) => (
              <Link
                key={rel.id}
                href={`/rooms/${rel.slug}`}
                className="group bg-white border border-[#E3E0D7] rounded-sm overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="sm:w-48 aspect-[4/3] sm:aspect-auto overflow-hidden shrink-0">
                  <ResortImage
                    src={rel.images[0].src}
                    alt={rel.images[0].alt}
                    tone="teal"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-[#172B2C]">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-[#657370] mt-1">
                      {rel.sizeSqm} m² · Up to {rel.maxTotalGuests} guests
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-[#073C3D] mt-4">
                    From {formatUsdFromCents(rel.baseNightlyRateCents)} / night →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
