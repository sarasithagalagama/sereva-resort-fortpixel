"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Printer, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { useBookingStore } from "@/store/useBookingStore";
import { formatDisplayDate, formatUsdFromCents } from "@/lib/date";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref");
  const { savedPreviews } = useBookingStore();
  const preview =
    savedPreviews.find((p) => p.reference === ref) || savedPreviews[0];

  return (
    <div className="sereva-container py-14 md:py-20 max-w-3xl">
      <div className="bg-white border border-[#E3E0D7] rounded-sm p-8 md:p-12 space-y-6">
        <div className="flex items-center gap-3 text-[#073C3D]">
          <CheckCircle2 className="w-7 h-7 text-[#D5B373]" />
          <span className="editorial-label">Reservation Preview</span>
        </div>

        <h1 className="font-serif text-4xl md:text-5xl text-[#172B2C]">
          Your Sereva escape.
        </h1>

        <p className="text-sm text-[#657370] leading-relaxed">
          This is a locally generated reservation preview for portfolio
          demonstration. <strong>No real reservation has been made</strong>{" "}
          and <strong>no payment has been collected</strong>.
        </p>

        {preview ? (
          <div className="bg-[#F7F5EE] border border-[#E3E0D7] rounded-sm p-6 space-y-4">
            <div className="flex flex-wrap justify-between gap-4 border-b border-[#E3E0D7] pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#657370]">
                  Preview Reference
                </p>
                <p className="font-serif text-2xl text-[#073C3D]">
                  {preview.reference}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-wider text-[#657370]">
                  Estimated Total
                </p>
                <p className="font-serif text-2xl text-[#073C3D]">
                  {formatUsdFromCents(preview.pricing.totalCents)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-xs text-[#657370] block">
                  Accommodation
                </span>
                <strong className="text-[#172B2C]">{preview.roomName}</strong>
              </div>
              <div>
                <span className="text-xs text-[#657370] block">Dates</span>
                <strong className="text-[#172B2C]">
                  {formatDisplayDate(preview.checkIn)} –{" "}
                  {formatDisplayDate(preview.checkOut)} (
                  {preview.pricing.nights} nights)
                </strong>
              </div>
              <div>
                <span className="text-xs text-[#657370] block">Guests</span>
                <strong className="text-[#172B2C]">
                  {preview.adults} Adults
                  {preview.children > 0 ? `, ${preview.children} Children` : ""} ·{" "}
                  {preview.rooms} {preview.rooms === 1 ? "Room" : "Rooms"}
                </strong>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 bg-[#F7F5EE] border border-[#E3E0D7] rounded-sm text-sm text-[#657370]">
            No active reservation preview found. Start by selecting your dates
            and suite.
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-4 no-print">
          <Link
            href="/my-stay"
            className="inline-flex items-center gap-2 bg-[#073C3D] text-white text-sm font-semibold px-5 py-3 rounded-sm"
          >
            <span>View Stay Summary</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 border border-[#073C3D] text-[#073C3D] text-sm font-semibold px-5 py-3 rounded-sm cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Stay Summary</span>
          </button>
          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 border border-[#E3E0D7] text-[#172B2C] text-sm font-medium px-5 py-3 rounded-sm"
          >
            Explore More Experiences
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#657370] hover:text-[#073C3D] px-3 py-3"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function BookingConfirmationPage() {
  return (
    <PageShell>
      <Suspense
        fallback={
          <div className="sereva-container py-16 text-sm text-[#657370]">
            Loading confirmation preview...
          </div>
        }
      >
        <ConfirmationContent />
      </Suspense>
    </PageShell>
  );
}
