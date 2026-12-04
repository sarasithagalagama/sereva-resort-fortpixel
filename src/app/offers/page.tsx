import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";
import { SPECIAL_OFFERS } from "@/data/offers";

export default function OffersPage() {
  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-16 md:py-24">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">
            Curated Packages
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white">
            A little more to look forward to.
          </h1>
          <p className="mt-4 text-base text-[#F7F5EE]/85 max-w-2xl">
            Illustrative seasonal packages and extended-stay savings integrated
            directly into our reservation calculator.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="sereva-container grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPECIAL_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="bg-white border border-[#E3E0D7] rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ResortImage
                  src={offer.image}
                  alt={offer.title}
                  tone="teal"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="editorial-label text-[#073C3D]">
                    {offer.badge}
                  </span>
                  <h2 className="font-serif text-2xl text-[#172B2C] mt-1">
                    {offer.title}
                  </h2>
                  <p className="text-sm text-[#657370] mt-2">{offer.summary}</p>
                </div>
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-[#E3E0D7]">
                  <Link
                    href={`/offers/${offer.slug}`}
                    className="text-xs font-semibold text-[#073C3D] hover:underline"
                  >
                    View Offer Details
                  </Link>
                  <Link
                    href={`/booking?offer=${offer.slug}`}
                    className="inline-flex items-center gap-1 bg-[#D5B373] text-[#073C3D] text-xs font-semibold px-3.5 py-2 rounded-sm"
                  >
                    <span>Apply</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
