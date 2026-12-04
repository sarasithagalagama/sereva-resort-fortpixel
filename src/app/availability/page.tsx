"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Users, Maximize2, CheckCircle2, AlertCircle } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { FloatingSearchBar } from "@/components/availability/FloatingSearchBar";
import { ResortImage } from "@/components/ui/ResortImage";
import { ROOMS } from "@/data/rooms";
import { useBookingStore } from "@/store/useBookingStore";
import { checkRoomAvailability } from "@/lib/availability";
import { calculateReservationPricing } from "@/lib/pricing";
import { formatDisplayDate, formatUsdFromCents } from "@/lib/date";

export default function AvailabilityPage() {
  const { search } = useBookingStore();

  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-14 md:py-20">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">
            Illustrative Availability
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-white">
            Available Accommodations
          </h1>
          <p className="mt-3 text-sm md:text-base text-[#F7F5EE]/85 max-w-2xl">
            Showing illustrative availability for{" "}
            <strong>{formatDisplayDate(search.checkIn)}</strong> to{" "}
            <strong>{formatDisplayDate(search.checkOut)}</strong> ·{" "}
            {search.adults} {search.adults === 1 ? "Adult" : "Adults"}
            {search.children > 0
              ? `, ${search.children} ${search.children === 1 ? "Child" : "Children"}`
              : ""}{" "}
            · {search.rooms} {search.rooms === 1 ? "Room" : "Rooms"}.
          </p>
          <div className="mt-8">
            <FloatingSearchBar variant="inline" />
          </div>
          <p className="mt-4 text-xs text-[#E8D9B9]/80">
            Portfolio demonstration: availability and inventory are deterministic
            illustrative records. No real resort inventory is queried.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="sereva-container space-y-6">
          {ROOMS.map((room) => {
            const avail = checkRoomAvailability(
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

            return (
              <div
                key={room.id}
                className="bg-white border border-[#E3E0D7] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto overflow-hidden">
                  <ResortImage
                    src={room.images[0].src}
                    alt={room.images[0].alt}
                    tone="teal"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-5 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium mb-2">
                      {avail.available ? (
                        <span className="inline-flex items-center gap-1 text-[#073C3D]">
                          <CheckCircle2 className="w-4 h-4 text-[#073C3D]" />
                          {avail.availableUnits} unit
                          {avail.availableUnits > 1 ? "s" : ""} available
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-amber-700">
                          <AlertCircle className="w-4 h-4" />
                          {avail.reason}
                        </span>
                      )}
                    </div>
                    <h2 className="font-serif text-3xl text-[#172B2C]">
                      {room.name}
                    </h2>
                    <p className="mt-2 text-sm text-[#657370]">
                      {room.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#657370]">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#073C3D]" />
                        Up to {room.maxTotalGuests} guests
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="w-3.5 h-3.5 text-[#073C3D]" />
                        {room.sizeSqm} m²
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <Link
                      href={`/rooms/${room.slug}`}
                      className="text-xs font-semibold text-[#073C3D] hover:underline"
                    >
                      View Suite Details →
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-3 p-6 bg-[#F7F5EE] border-t lg:border-t-0 lg:border-l border-[#E3E0D7] flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#657370]">
                      Estimated Total ({pricing.nights} nights)
                    </p>
                    <p className="font-serif text-3xl text-[#073C3D] mt-1">
                      {formatUsdFromCents(pricing.totalCents)}
                    </p>
                    <p className="text-xs text-[#657370] mt-1">
                      Includes 12% illustrative taxes &amp; fees
                    </p>
                  </div>

                  <div className="mt-6">
                    {avail.available ? (
                      <Link
                        href={`/booking?room=${room.slug}`}
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm py-3 px-4 rounded-sm transition-colors"
                      >
                        <span>Select &amp; Book</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="w-full bg-[#E3E0D7] text-[#657370] text-sm font-medium py-3 px-4 rounded-sm cursor-not-allowed"
                      >
                        Unavailable
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
