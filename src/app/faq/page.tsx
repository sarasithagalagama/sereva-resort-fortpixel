import React from "react";
import { PageShell } from "@/components/layout/PageShell";

const FAQS = [
  {
    q: "Is SEREVA an operating hotel or resort?",
    a: "No. SEREVA — Luxury Resort & Spa is a self-initiated portfolio concept designed and developed by FortPixel to demonstrate luxury hospitality UX, availability logic, and reservation interfaces.",
  },
  {
    q: "Are real reservations or payments processed?",
    a: "No. All room inventory, nightly rates, availability results, and reservation previews are illustrative. No payment card information is collected.",
  },
  {
    q: "How are nightly rates calculated?",
    a: "Rates are calculated per night in integer cents, accounting for base room rates, weekend adjustments, seasonal multipliers, room quantity, optional additions, and eligible promotional discounts.",
  },
  {
    q: "Where is my 'My Stay' itinerary stored?",
    a: "Non-sensitive stay selections (such as dates, room choice, and itinerary notes) are stored locally in your browser's localStorage.",
  },
];

export default function FaqPage() {
  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-16 md:py-20">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">Information</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="sereva-container max-w-3xl space-y-4">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="bg-white border border-[#E3E0D7] rounded-sm p-6"
            >
              <h2 className="font-serif text-2xl text-[#172B2C]">{item.q}</h2>
              <p className="text-sm text-[#657370] mt-2 leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
