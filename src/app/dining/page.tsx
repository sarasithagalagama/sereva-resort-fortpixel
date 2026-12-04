import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";
import { DINING_VENUES } from "@/data/dining";

export default function DiningPage() {
  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-16 md:py-24">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">
            Flavours &amp; Experiences
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white">
            Taste the extraordinary.
          </h1>
          <p className="mt-4 text-base text-[#F7F5EE]/85 max-w-2xl">
            Seasonal coastal ingredients, wood-fired simplicity, and
            unhurried tables overlooking the sea.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="sereva-container grid grid-cols-1 md:grid-cols-2 gap-8">
          {DINING_VENUES.map((venue) => (
            <article
              key={venue.id}
              className="bg-white border border-[#E3E0D7] rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <ResortImage
                  src={venue.image}
                  alt={venue.name}
                  tone="midnight"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="editorial-label text-[#073C3D]">
                    {venue.hours}
                  </p>
                  <h2 className="font-serif text-3xl text-[#172B2C] mt-1">
                    {venue.name}
                  </h2>
                  <p className="text-sm text-[#657370] mt-2">
                    {venue.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={`/dining/${venue.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#073C3D] hover:text-[#D5B373]"
                  >
                    <span>View Venue &amp; Sample Menu</span>
                    <ArrowRight className="w-4 h-4" />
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
