import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";
import { EXPERIENCES } from "@/data/experiences";
import { formatUsdFromCents } from "@/lib/date";

export default function ExperiencesPage() {
  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-16 md:py-24">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">
            Resort Experiences
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white">
            Moments worth keeping.
          </h1>
          <p className="mt-4 text-base text-[#F7F5EE]/85 max-w-2xl">
            Curated coastal, culinary, and restorative experiences. All
            availability and pricing are illustrative portfolio records.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="sereva-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="bg-white border border-[#E3E0D7] rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ResortImage
                  src={exp.image}
                  alt={exp.title}
                  tone="teal"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="editorial-label text-[#073C3D]">
                    {exp.category} · {exp.duration}
                  </span>
                  <h2 className="font-serif text-2xl text-[#172B2C] mt-1">
                    {exp.title}
                  </h2>
                  <p className="text-sm text-[#657370] mt-2">
                    {exp.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E3E0D7] flex items-center justify-between">
                  <span className="font-serif text-xl text-[#073C3D]">
                    {formatUsdFromCents(exp.priceCents)}{" "}
                    <span className="text-xs font-sans text-[#657370]">
                      ({exp.pricingUnit})
                    </span>
                  </span>
                  <Link
                    href={`/experiences/${exp.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#073C3D] hover:text-[#D5B373]"
                  >
                    <span>Explore</span>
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
