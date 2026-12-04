"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Users, Maximize2, ArrowRight, SlidersHorizontal, X } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { FloatingSearchBar } from "@/components/availability/FloatingSearchBar";
import { ResortImage } from "@/components/ui/ResortImage";
import { ROOMS } from "@/data/rooms";
import { useBookingStore } from "@/store/useBookingStore";
import { checkRoomAvailability } from "@/lib/availability";
import { formatUsdFromCents } from "@/lib/date";

export default function RoomsPage() {
  const { search } = useBookingStore();
  const [maxPriceUsd, setMaxPriceUsd] = useState<number>(700);
  const [onlyOceanView, setOnlyOceanView] = useState(false);
  const [onlyPrivatePool, setOnlyPrivatePool] = useState(false);
  const [onlyFamily, setOnlyFamily] = useState(false);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const filteredRooms = useMemo(() => {
    const list = ROOMS.filter((room) => {
      const priceUsd = room.baseNightlyRateCents / 100;
      if (priceUsd > maxPriceUsd) return false;
      if (onlyOceanView && room.viewType === "Garden") return false;
      if (onlyPrivatePool && !room.hasPrivatePool) return false;
      if (onlyFamily && !room.isFamilyFriendly) return false;
      if (onlyAvailable) {
        const avail = checkRoomAvailability(
          room,
          search.checkIn,
          search.checkOut,
          search.adults,
          search.children,
          search.rooms
        );
        if (!avail.available) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.baseNightlyRateCents - b.baseNightlyRateCents);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.baseNightlyRateCents - a.baseNightlyRateCents);
    }
    return list;
  }, [
    maxPriceUsd,
    onlyOceanView,
    onlyPrivatePool,
    onlyFamily,
    onlyAvailable,
    sortBy,
    search,
  ]);

  const clearFilters = () => {
    setMaxPriceUsd(700);
    setOnlyOceanView(false);
    setOnlyPrivatePool(false);
    setOnlyFamily(false);
    setOnlyAvailable(false);
    setSortBy("featured");
  };

  return (
    <PageShell>
      {/* Editorial Intro */}
      <section className="bg-[#073C3D] text-white py-16 md:py-24">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">
            Accommodations
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white max-w-3xl leading-tight">
            Rooms, Suites &amp; Private Residences
          </h1>
          <p className="mt-4 text-base text-[#F7F5EE]/85 max-w-2xl">
            Six distinct sanctuaries crafted with natural stone, warm timber,
            and coastal light.
          </p>
          <div className="mt-10">
            <FloatingSearchBar variant="inline" />
          </div>
        </div>
      </section>

      {/* Filters & Listing */}
      <section className="py-12 md:py-20">
        <div className="sereva-container">
          {/* Filter Bar */}
          <div className="bg-white border border-[#E3E0D7] rounded-sm p-5 mb-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E3E0D7]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#172B2C]">
                <SlidersHorizontal className="w-4 h-4 text-[#073C3D]" />
                <span>
                  Showing {filteredRooms.length} of {ROOMS.length} accommodations
                </span>
              </div>
              <div className="flex items-center gap-4">
                <select
                  aria-label="Sort accommodations"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
                  }
                  className="bg-[#F7F5EE] border border-[#E3E0D7] rounded-sm px-3 py-1.5 text-xs font-medium text-[#172B2C]"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#073C3D] hover:text-[#D5B373] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear All Filters
                </button>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4 md:gap-6">
              <label className="flex items-center gap-2 text-xs font-medium text-[#172B2C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyOceanView}
                  onChange={(e) => setOnlyOceanView(e.target.checked)}
                  className="accent-[#073C3D]"
                />
                Ocean View
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-[#172B2C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyPrivatePool}
                  onChange={(e) => setOnlyPrivatePool(e.target.checked)}
                  className="accent-[#073C3D]"
                />
                Private Pool
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-[#172B2C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyFamily}
                  onChange={(e) => setOnlyFamily(e.target.checked)}
                  className="accent-[#073C3D]"
                />
                Family Friendly
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-[#172B2C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="accent-[#073C3D]"
                />
                Available for Selected Dates
              </label>
              <div className="flex items-center gap-3 ml-auto">
                <span className="text-xs text-[#657370]">
                  Max rate: <strong className="text-[#172B2C]">${maxPriceUsd}/night</strong>
                </span>
                <input
                  type="range"
                  min={180}
                  max={700}
                  step={20}
                  value={maxPriceUsd}
                  onChange={(e) => setMaxPriceUsd(Number(e.target.value))}
                  aria-label="Maximum nightly rate"
                  className="accent-[#073C3D]"
                />
              </div>
            </div>
          </div>

          {/* Room Grid */}
          {filteredRooms.length === 0 ? (
            <div className="bg-white border border-[#E3E0D7] rounded-sm p-12 text-center">
              <p className="font-serif text-2xl text-[#172B2C]">
                No accommodations match your current filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 inline-flex items-center gap-2 bg-[#073C3D] text-white text-sm font-semibold px-5 py-2.5 rounded-sm cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRooms.map((room) => {
                const avail = checkRoomAvailability(
                  room,
                  search.checkIn,
                  search.checkOut,
                  search.adults,
                  search.children,
                  search.rooms
                );
                return (
                  <article
                    key={room.id}
                    className="bg-white border border-[#E3E0D7] rounded-sm overflow-hidden flex flex-col group"
                  >
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <ResortImage
                        src={room.images[0].src}
                        alt={room.images[0].alt}
                        tone="teal"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-3 left-3 bg-[#073C3D]/90 text-[#E8D9B9] text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-sm">
                        {room.viewType} View
                      </span>
                    </div>

                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <h2 className="font-serif text-2xl text-[#172B2C]">
                          {room.name}
                        </h2>
                        <p className="mt-2 text-sm text-[#657370] line-clamp-2">
                          {room.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#657370]">
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-[#073C3D]" />
                            Up to {room.maxTotalGuests}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Maximize2 className="w-3.5 h-3.5 text-[#073C3D]" />
                            {room.sizeSqm} m²
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-[#073C3D] font-medium">
                          {avail.available
                            ? `${avail.availableUnits} unit${avail.availableUnits > 1 ? "s" : ""} available for selected dates (illustrative)`
                            : avail.reason}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#E3E0D7]">
                        <div className="flex items-baseline justify-between mb-4">
                          <span className="text-xs uppercase tracking-wider text-[#657370]">
                            Illustrative Rate
                          </span>
                          <span className="font-serif text-2xl text-[#073C3D]">
                            {formatUsdFromCents(room.baseNightlyRateCents)}
                            <span className="text-xs font-sans text-[#657370]">
                              {" "}
                              / night
                            </span>
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <Link
                            href={`/rooms/${room.slug}`}
                            className="inline-flex items-center justify-center border border-[#073C3D] text-[#073C3D] hover:bg-[#073C3D] hover:text-white text-xs font-semibold py-2.5 px-3 rounded-sm transition-colors"
                          >
                            View Room
                          </Link>
                          <Link
                            href={`/booking?room=${room.slug}`}
                            className="inline-flex items-center justify-center gap-1 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] text-xs font-semibold py-2.5 px-3 rounded-sm transition-colors"
                          >
                            <span>Reserve</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
