import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";
import { SPA_TREATMENTS, getSpaBySlug } from "@/data/spa";
import { formatUsdFromCents } from "@/lib/date";

export function generateStaticParams() {
  return SPA_TREATMENTS.map((s) => ({ slug: s.slug }));
}

export default async function SpaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getSpaBySlug(slug);
  if (!treatment) notFound();

  return (
    <PageShell>
      <div className="sereva-container py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 aspect-[16/10] overflow-hidden rounded-sm">
          <ResortImage
            src={treatment.image}
            alt={treatment.name}
            priority
            tone="teal"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 space-y-5">
          <Link href="/spa" className="text-xs text-[#073C3D] hover:underline">
            ← Back to Spa &amp; Wellness
          </Link>
          <h1 className="font-serif text-4xl text-[#172B2C]">
            {treatment.name}
          </h1>
          <div className="flex items-center gap-4 text-sm text-[#657370]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#073C3D]" />
              {treatment.durationMinutes} minutes
            </span>
            <span className="font-serif text-2xl text-[#073C3D]">
              {formatUsdFromCents(treatment.priceCents)}
            </span>
          </div>
          <p className="text-base text-[#657370] leading-relaxed">
            {treatment.description}
          </p>
          <ul className="space-y-2 pt-2">
            {treatment.highlights.map((h) => (
              <li
                key={h}
                className="flex items-center gap-2 text-sm text-[#172B2C]"
              >
                <Check className="w-4 h-4 text-[#D5B373]" />
                {h}
              </li>
            ))}
          </ul>
          <div className="pt-4">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-6 py-3 rounded-sm"
            >
              Add to Reservation Preview
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
