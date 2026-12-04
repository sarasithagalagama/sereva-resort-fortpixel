import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";
import { EXPERIENCES, getExperienceBySlug } from "@/data/experiences";
import { formatUsdFromCents } from "@/lib/date";

export function generateStaticParams() {
  return EXPERIENCES.map((e) => ({ slug: e.slug }));
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) notFound();

  return (
    <PageShell>
      <div className="sereva-container py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 aspect-[16/10] overflow-hidden rounded-sm">
          <ResortImage
            src={exp.image}
            alt={exp.title}
            priority
            tone="teal"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 space-y-5">
          <Link
            href="/experiences"
            className="text-xs text-[#073C3D] hover:underline"
          >
            ← Back to Experiences
          </Link>
          <p className="editorial-label text-[#073C3D]">
            {exp.category} · {exp.duration}
          </p>
          <h1 className="font-serif text-4xl text-[#172B2C]">{exp.title}</h1>
          <p className="font-serif text-2xl text-[#073C3D]">
            {formatUsdFromCents(exp.priceCents)}{" "}
            <span className="text-xs font-sans text-[#657370]">
              ({exp.pricingUnit}, illustrative)
            </span>
          </p>
          <p className="text-base text-[#657370] leading-relaxed">
            {exp.description}
          </p>
          <ul className="space-y-2 pt-2">
            {exp.highlights.map((h) => (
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
              Add to Your Stay
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
