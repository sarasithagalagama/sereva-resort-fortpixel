"use client";

import React from "react";
import Link from "next/link";
import { Printer, Trash2, ArrowRight, Calendar } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { useBookingStore } from "@/store/useBookingStore";
import { formatDisplayDate, formatUsdFromCents } from "@/lib/date";

export default function MyStayPage() {
  const { savedPreviews, removePreview, updateItineraryNote } =
    useBookingStore();

  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-14 md:py-20 no-print">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">
            Personalized Stay Planner
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-white">
            My Stay
          </h1>
          <p className="mt-3 text-sm md:text-base text-[#F7F5EE]/85 max-w-2xl">
            Review your saved reservation previews, customize a daily itinerary,
            or print your stay summary. All selections are stored locally in
            your browser.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="sereva-container space-y-8">
          {savedPreviews.length === 0 ? (
            <div className="bg-white border border-[#E3E0D7] rounded-sm p-10 text-center space-y-4">
              <Calendar className="w-8 h-8 text-[#073C3D] mx-auto" />
              <h2 className="font-serif text-3xl text-[#172B2C]">
                No saved stay previews yet
              </h2>
              <p className="text-sm text-[#657370] max-w-md mx-auto">
                Explore our rooms and suites or create a reservation preview to
                plan your daily itinerary.
              </p>
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-6 py-3 rounded-sm"
              >
                <span>Plan Your Stay</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            savedPreviews.map((preview) => {
              const days = Array.from(
                { length: Math.max(1, preview.pricing.nights) },
                (_, i) => i + 1
              );
              return (
                <article
                  key={preview.reference}
                  className="bg-white border border-[#E3E0D7] rounded-sm p-6 md:p-8 space-y-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E3E0D7] pb-5">
                    <div>
                      <span className="editorial-label text-[#073C3D]">
                        Preview {preview.reference}
                      </span>
                      <h2 className="font-serif text-3xl text-[#172B2C] mt-1">
                        {preview.roomName}
                      </h2>
                      <p className="text-sm text-[#657370] mt-1">
                        {formatDisplayDate(preview.checkIn)} –{" "}
                        {formatDisplayDate(preview.checkOut)} (
                        {preview.pricing.nights} nights) · {preview.adults}{" "}
                        Adults
                        {preview.children > 0
                          ? `, ${preview.children} Children`
                          : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 no-print">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 border border-[#073C3D] text-[#073C3D] text-xs font-semibold px-4 py-2 rounded-sm cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Print
                      </button>
                      <button
                        type="button"
                        onClick={() => removePreview(preview.reference)}
                        className="inline-flex items-center gap-1.5 border border-red-200 text-red-700 text-xs font-semibold px-4 py-2 rounded-sm cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Daily Itinerary Planner */}
                  <div>
                    <h3 className="font-serif text-2xl text-[#172B2C] mb-3">
                      Daily Stay Itinerary
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {days.map((day) => {
                        const existing = preview.itineraryNotes.find(
                          (n) => n.day === day
                        );
                        return (
                          <div
                            key={day}
                            className="bg-[#F7F5EE] border border-[#E3E0D7] rounded-sm p-4"
                          >
                            <label className="block text-xs font-semibold uppercase tracking-wider text-[#073C3D] mb-2">
                              Day {day}
                            </label>
                            <textarea
                              rows={2}
                              value={existing?.note || ""}
                              onChange={(e) =>
                                updateItineraryNote(
                                  preview.reference,
                                  day,
                                  e.target.value
                                )
                              }
                              placeholder="e.g. Morning yoga, poolside lunch, sunset dinner..."
                              className="w-full bg-white border border-[#E3E0D7] rounded-sm p-2 text-xs text-[#172B2C]"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E3E0D7]">
                    <p className="text-xs text-[#657370]">
                      Illustrative Estimated Total:{" "}
                      <strong className="text-base text-[#073C3D] font-serif">
                        {formatUsdFromCents(preview.pricing.totalCents)}
                      </strong>
                    </p>
                    <Link
                      href="/experiences"
                      className="text-xs font-semibold text-[#073C3D] hover:underline no-print"
                    >
                      Explore Resort Experiences →
                    </Link>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </PageShell>
  );
}
