"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Calendar, Users, BedDouble, ArrowRight } from "lucide-react";
import { useBookingStore } from "@/store/useBookingStore";
import { addDaysISO, getTodayISO } from "@/lib/date";

interface FloatingSearchBarProps {
  variant?: "hero" | "inline";
}

export function FloatingSearchBar({ variant = "hero" }: FloatingSearchBarProps) {
  const router = useRouter();
  const { search, setSearch } = useBookingStore();
  const today = getTodayISO();

  const handleCheckInChange = (value: string) => {
    const safeCheckIn = value < today ? today : value;
    const minCheckOut = addDaysISO(safeCheckIn, 1);
    setSearch({
      checkIn: safeCheckIn,
      checkOut: search.checkOut <= safeCheckIn ? minCheckOut : search.checkOut,
    });
  };

  const handleCheckOutChange = (value: string) => {
    const minCheckOut = addDaysISO(search.checkIn, 1);
    setSearch({
      checkOut: value < minCheckOut ? minCheckOut : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/availability");
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Room availability search"
      className={`w-full bg-[#073C3D] border border-[#D5B373]/40 shadow-2xl rounded-sm p-4 md:p-6 ${
        variant === "hero" ? "max-w-6xl mx-auto" : ""
      }`}
    >
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 items-end">
        {/* Check-in */}
        <div className="col-span-1">
          <label
            htmlFor="search-checkin"
            className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#E8D9B9] mb-1.5 md:mb-2 font-semibold"
          >
            <Calendar className="w-4 h-4 text-[#D5B373]" />
            Check-in
          </label>
          <input
            id="search-checkin"
            type="date"
            min={today}
            value={search.checkIn}
            onChange={(e) => handleCheckInChange(e.target.value)}
            className="booking-date-input w-full min-h-[44px] bg-[#052D2F] border border-white/25 rounded-sm px-3 py-2.5 md:py-3 text-sm text-white focus:outline-none focus:border-[#D5B373]"
          />
        </div>

        {/* Check-out */}
        <div className="col-span-1">
          <label
            htmlFor="search-checkout"
            className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#E8D9B9] mb-1.5 md:mb-2 font-semibold"
          >
            <Calendar className="w-4 h-4 text-[#D5B373]" />
            Check-out
          </label>
          <input
            id="search-checkout"
            type="date"
            min={addDaysISO(search.checkIn, 1)}
            value={search.checkOut}
            onChange={(e) => handleCheckOutChange(e.target.value)}
            className="booking-date-input w-full min-h-[44px] bg-[#052D2F] border border-white/25 rounded-sm px-3 py-2.5 md:py-3 text-sm text-white focus:outline-none focus:border-[#D5B373]"
          />
        </div>

        {/* Adults */}
        <div className="col-span-1">
          <label
            htmlFor="search-adults"
            className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#E8D9B9] mb-2 font-semibold"
          >
            <Users className="w-4 h-4 text-[#D5B373]" />
            Adults
          </label>
          <select
            id="search-adults"
            value={search.adults}
            onChange={(e) => setSearch({ adults: Number(e.target.value) })}
            className="w-full bg-[#052D2F] border border-white/25 rounded-sm px-3 py-3 text-sm text-white focus:outline-none focus:border-[#D5B373]"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Adult" : "Adults"}
              </option>
            ))}
          </select>
        </div>

        {/* Children */}
        <div className="col-span-1">
          <label
            htmlFor="search-children"
            className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#E8D9B9] mb-2 font-semibold"
          >
            <Users className="w-4 h-4 text-[#D5B373]" />
            Children
          </label>
          <select
            id="search-children"
            value={search.children}
            onChange={(e) => setSearch({ children: Number(e.target.value) })}
            className="w-full bg-[#052D2F] border border-white/25 rounded-sm px-3 py-3 text-sm text-white focus:outline-none focus:border-[#D5B373]"
          >
            {[0, 1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Child" : "Children"}
              </option>
            ))}
          </select>
        </div>

        {/* Rooms */}
        <div className="col-span-2 md:col-span-1">
          <label
            htmlFor="search-rooms"
            className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#E8D9B9] mb-2 font-semibold"
          >
            <BedDouble className="w-4 h-4 text-[#D5B373]" />
            Rooms
          </label>
          <select
            id="search-rooms"
            value={search.rooms}
            onChange={(e) => setSearch({ rooms: Number(e.target.value) })}
            className="w-full bg-[#052D2F] border border-white/25 rounded-sm px-3 py-3 text-sm text-white focus:outline-none focus:border-[#D5B373]"
          >
            {[1, 2, 3].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Room" : "Rooms"}
              </option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <div className="col-span-2 md:col-span-1">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-5 py-3 rounded-sm transition-colors cursor-pointer"
          >
            <span>Check Availability</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </form>
  );
}
