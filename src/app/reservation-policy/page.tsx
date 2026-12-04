import React from "react";
import { PageShell } from "@/components/layout/PageShell";

export default function ReservationPolicyPage() {
  return (
    <PageShell>
      <div className="sereva-container py-14 md:py-20 max-w-3xl space-y-6">
        <p className="editorial-label text-[#073C3D]">Booking Information</p>
        <h1 className="font-serif text-4xl md:text-5xl text-[#172B2C]">
          Reservation Policy
        </h1>
        <p className="text-sm text-[#657370] leading-relaxed">
          All reservation previews generated on SEREVA are illustrative
          demonstrations. Check-in is modeled from 3:00 PM and check-out until
          12:00 PM. Minimum stay rules apply to select villas and residences.
        </p>
      </div>
    </PageShell>
  );
}
