import React from "react";
import { PageShell } from "@/components/layout/PageShell";

export default function PrivacyPage() {
  return (
    <PageShell>
      <div className="sereva-container py-14 md:py-20 max-w-3xl space-y-6">
        <p className="editorial-label text-[#073C3D]">Legal &amp; Disclosure</p>
        <h1 className="font-serif text-4xl md:text-5xl text-[#172B2C]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#657370] leading-relaxed">
          SEREVA is a portfolio concept website by FortPixel. No personal
          contact information, identity documents, or payment details are
          transmitted to external servers or persisted in browser storage.
        </p>
        <p className="text-sm text-[#657370] leading-relaxed">
          Non-sensitive stay preferences (selected dates, suite category, and
          itinerary notes) are stored locally in your browser via localStorage
          for the My Stay planner.
        </p>
      </div>
    </PageShell>
  );
}
