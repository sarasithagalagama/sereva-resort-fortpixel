import React from "react";
import Link from "next/link";
import {
  Waves,
  Sparkles,
  Dumbbell,
  Utensils,
  Coffee,
  Trees,
  Umbrella,
  BedDouble,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";

const AMENITIES = [
  {
    icon: Waves,
    title: "Infinity Pool",
    desc: "Oceanfront salt-balanced infinity pool with shaded daybeds and sunset views.",
  },
  {
    icon: Sparkles,
    title: "Spa & Wellness",
    desc: "Botanical treatment pavilions and open-air yoga overlooking the tide.",
  },
  {
    icon: Dumbbell,
    title: "Fitness Pavilion",
    desc: "Natural-light movement studio with timber equipment and coastal views.",
  },
  {
    icon: Utensils,
    title: "Oceanfront Dining",
    desc: "Kora Signature Restaurant, Morning Pavilion, and Solis Poolside Lounge.",
  },
  {
    icon: Coffee,
    title: "Guest Lounge",
    desc: "Quiet library salon with artisanal tea, coffee, and evening aperitifs.",
  },
  {
    icon: Trees,
    title: "Resort Gardens",
    desc: "Landscaped tropical pathways with frangipani, palms, and herb gardens.",
  },
  {
    icon: Umbrella,
    title: "Private Beach Experience",
    desc: "Secluded shoreline loungers and complimentary non-motorized water gear.",
  },
  {
    icon: BedDouble,
    title: "In-Room Comforts",
    desc: "Organic coastal linen, rain showers, and private terraces in every suite.",
  },
];

export default function AmenitiesPage() {
  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-16 md:py-24">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">
            Resort Facilities
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white">
            Every detail, thoughtfully considered.
          </h1>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="sereva-container space-y-12">
          <div className="aspect-[16/9] overflow-hidden rounded-sm">
            <ResortImage
              src="/images/resort/infinity-pool.webp"
              alt="SEREVA infinity pool"
              priority
              tone="midnight"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AMENITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-[#E3E0D7] rounded-sm p-6 space-y-3"
                >
                  <Icon className="w-6 h-6 text-[#073C3D]" strokeWidth={1.5} />
                  <h2 className="font-serif text-2xl text-[#172B2C]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#657370]">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-7 py-3.5 rounded-sm"
            >
              Book Your Stay
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
