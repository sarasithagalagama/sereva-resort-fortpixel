import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";
import { SPECIAL_OFFERS, getOfferBySlug } from "@/data/offers";

export function generateStaticParams() {
  return SPECIAL_OFFERS.map((o) => ({ slug: o.slug }));
}

export default async function OfferDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const offer = getOfferBySlug(slug);
  if (!offer) notFound();

  return (
    <PageShell>
      <div className="sereva-container py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 aspect-[16/10] overflow-hidden rounded-sm">
          <ResortImage
            src={offer.image}
            alt={offer.title}
            priority
            tone="teal"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 space-y-5">
          <Link href="/offers" className="text-xs text-[#073C3D] hover:underline">
            ← Back to Offers
          </Link>
          <p className="editorial-label text-[#073C3D]">{offer.badge}</p>
          <h1 className="font-serif text-4xl text-[#172B2C]">{offer.title}</h1>
          <p className="text-base text-[#657370] leading-relaxed">
            {offer.description}
          </p>
          <div className="space-y-2 pt-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#172B2C]">
              Inclusions
            </h2>
            {offer.inclusions.map((inc) => (
              <p
                key={inc}
                className="flex items-center gap-2 text-sm text-[#657370]"
              >
                <Check className="w-4 h-4 text-[#D5B373]" />
                {inc}
              </p>
            ))}
          </div>
          <div className="pt-4">
            <Link
              href={`/booking?offer=${offer.slug}`}
              className="inline-flex items-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-6 py-3 rounded-sm"
            >
              <span>Apply to Reservation Preview</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
