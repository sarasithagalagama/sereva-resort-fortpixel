import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";

export default function AboutPage() {
  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-16 md:py-24">
        <div className="sereva-container max-w-4xl">
          <p className="editorial-label text-[#E8D9B9] mb-3">Our Story</p>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight">
            A place to pause.
            <br />
            <span className="italic text-[#D5B373]">A world to discover.</span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-[#F7F5EE]/85 leading-relaxed">
            SEREVA is imagined as a sanctuary where contemporary coastal
            architecture meets unhurried hospitality. Designed &amp; Developed
            by FortPixel as an independent luxury hospitality concept.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="sereva-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[16/10] overflow-hidden rounded-sm">
            <ResortImage
              src="/images/resort/main-exterior.webp"
              alt="SEREVA main resort exterior"
              tone="teal"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-3xl md:text-4xl text-[#172B2C]">
              Architecture shaped by light and tide.
            </h2>
            <p className="text-base text-[#657370] leading-relaxed">
              Every suite, terrace, and garden pathway at Sereva is oriented
              around natural ventilation, warm timber, honed stone, and open
              ocean horizons. Rather than overwhelming the landscape, the
              resort invites you to slow down and notice the rhythm of the
              coast.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-6 py-3 rounded-sm"
              >
                <span>Explore Rooms &amp; Suites</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 border border-[#073C3D] text-[#073C3D] font-semibold text-sm px-6 py-3 rounded-sm"
              >
                View Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
