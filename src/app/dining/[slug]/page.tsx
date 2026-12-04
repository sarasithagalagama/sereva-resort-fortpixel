import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";
import { DINING_VENUES, getDiningBySlug } from "@/data/dining";

export function generateStaticParams() {
  return DINING_VENUES.map((v) => ({ slug: v.slug }));
}

export default async function DiningDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const venue = getDiningBySlug(slug);
  if (!venue) notFound();

  return (
    <PageShell>
      <div className="sereva-container py-12 md:py-16 space-y-12">
        <div>
          <Link href="/dining" className="text-xs text-[#073C3D] hover:underline">
            ← Back to Dining
          </Link>
          <p className="editorial-label text-[#073C3D] mt-4">{venue.hours}</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#172B2C] mt-2">
            {venue.name}
          </h1>
          <p className="text-base text-[#657370] mt-3 max-w-2xl">
            {venue.description}
          </p>
        </div>

        <div className="aspect-[16/9] overflow-hidden rounded-sm">
          <ResortImage
            src={venue.image}
            alt={venue.name}
            priority
            tone="midnight"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {venue.sampleMenu.map((section) => (
            <div
              key={section.course}
              className="bg-white border border-[#E3E0D7] rounded-sm p-6 space-y-4"
            >
              <h2 className="font-serif text-2xl text-[#172B2C] border-b border-[#E3E0D7] pb-2">
                {section.course} (Illustrative Menu)
              </h2>
              {section.items.map((item) => (
                <div key={item.name} className="flex justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[#172B2C]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#657370]">{item.description}</p>
                  </div>
                  <span className="font-serif text-lg text-[#073C3D]">
                    ${item.priceUsd}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
