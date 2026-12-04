import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Sparkles,
  Sun,
  Waves,
  Dumbbell,
  Utensils,
  Coffee,
  Trees,
  Umbrella,
  BedDouble,
  Users,
  Maximize2,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingSearchBar } from "@/components/availability/FloatingSearchBar";
import { ResortImage } from "@/components/ui/ResortImage";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { ROOMS } from "@/data/rooms";
import { SPECIAL_OFFERS } from "@/data/offers";
import { formatUsdFromCents } from "@/lib/date";

const FEATURED_ROOM_SLUGS = [
  "deluxe-garden-room",
  "ocean-view-suite",
  "private-pool-villa",
  "the-sereva-residence",
];

const AMENITY_ITEMS = [
  { icon: Waves, label: "Infinity Pool" },
  { icon: Sparkles, label: "Spa & Wellness" },
  { icon: Dumbbell, label: "Fitness Pavilion" },
  { icon: Utensils, label: "Oceanfront Dining" },
  { icon: Coffee, label: "Guest Lounge" },
  { icon: Trees, label: "Resort Gardens" },
  { icon: Umbrella, label: "Private Beach Experience" },
  { icon: BedDouble, label: "In-Room Comforts" },
];

export default function HomePage() {
  const featuredRooms = ROOMS.filter((r) =>
    FEATURED_ROOM_SLUGS.includes(r.slug)
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5EE]">
      {/* HERO SECTION */}
      <section className="relative bg-[#09232D] text-white overflow-visible">
        {/* Background Photography (Desktop vs Mobile) */}
        <div className="relative min-h-[520px] md:min-h-[720px] lg:min-h-[780px] flex flex-col justify-between">
          <div className="absolute inset-0 overflow-hidden">
            <ResortImage
              src="/images/hero/desktop-hero.jpg"
              alt="SEREVA luxury tropical resort infinity pool and oceanfront architecture at sunset"
              priority
              tone="midnight"
              aspectLabel="Desktop Hero · 1920 × 1080"
              className="hidden md:block w-full h-full object-cover object-center"
            />
            <ResortImage
              src="/images/hero/mobile-hero.jpg"
              alt="SEREVA luxury tropical resort infinity pool at sunset"
              priority
              tone="midnight"
              aspectLabel="Mobile Hero · 1080 × 1440"
              className="block md:hidden w-full h-full object-cover object-center"
            />
            {/* Localized gradient only behind left typography */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#09232D]/80 via-[#09232D]/35 to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#09232D]/50 to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Integrated Header */}
          <SiteHeader transparentOverHero />

          {/* Hero Content */}
          <div className="relative z-10 sereva-container pt-8 pb-16 md:pt-20 md:pb-36">
            <div className="max-w-3xl">
              <p className="editorial-label text-[#E8D9B9] mb-3 md:mb-4 drop-shadow-sm">
                A Sanctuary by the Sea
              </p>
              <h1 className="font-serif font-normal text-[38px] sm:text-[56px] lg:text-[78px] xl:text-[86px] leading-[1.04] tracking-tight text-white drop-shadow-sm">
                <span className="md:whitespace-nowrap">More than a stay.</span>
                <br />
                <span className="md:whitespace-nowrap">
                  A world of{" "}
                  <span className="italic text-[#E8D9B9]">your own.</span>
                </span>
              </h1>
              <p className="mt-4 md:mt-6 text-base md:text-lg text-white/95 max-w-xl leading-relaxed drop-shadow-sm">
                <span className="md:hidden">
                  Discover extraordinary surroundings, thoughtful hospitality
                  and moments worth keeping.
                </span>
                <span className="hidden md:inline">
                  Discover a slower rhythm of life, where extraordinary
                  surroundings and thoughtful hospitality create moments worth
                  keeping.
                </span>
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-7 py-4 rounded-sm transition-colors shadow-md"
                >
                  <span>Discover Sereva</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/rooms"
                  className="inline-flex items-center gap-2 bg-[#09232D]/40 backdrop-blur-xs border border-white/60 hover:border-[#E8D9B9] text-white hover:text-[#E8D9B9] font-medium text-sm px-7 py-4 rounded-sm transition-colors"
                >
                  Explore Our Rooms
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Room Availability Search */}
        <div className="relative z-20 sereva-container pb-6 md:pb-0 md:-mt-14 md:mb-[-48px]">
          <FloatingSearchBar variant="hero" />
        </div>
      </section>

      {/* RESORT INTRODUCTION */}
      <section className="bg-[#F7F5EE] pt-16 pb-20 md:pt-28 md:pb-28">
        <div className="sereva-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="editorial-label text-[#073C3D]">Welcome to Sereva</p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#172B2C] leading-[1.08]">
              A perfect blend of
              <br />
              nature and luxury.
            </h2>
            <p className="text-base text-[#657370] leading-relaxed">
              Surrounded by extraordinary natural beauty, Sereva is imagined as
              a sanctuary where contemporary comfort meets the timeless
              simplicity of coastal living.
            </p>

            <div className="pt-2 space-y-4 border-t border-[#E3E0D7]">
              <div className="flex items-start gap-3.5 pt-4">
                <Sparkles className="w-5 h-5 text-[#073C3D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl text-[#172B2C]">
                    Thoughtful Hospitality
                  </h3>
                  <p className="text-sm text-[#657370]">
                    Quiet, attentive service paced around your day.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Compass className="w-5 h-5 text-[#073C3D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl text-[#172B2C]">
                    Extraordinary Surroundings
                  </h3>
                  <p className="text-sm text-[#657370]">
                    Open-air architecture framed by sea and tropical gardens.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Sun className="w-5 h-5 text-[#073C3D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl text-[#172B2C]">
                    Restful Spaces
                  </h3>
                  <p className="text-sm text-[#657370]">
                    Natural stone, warm timber, and soft coastal linen.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border border-[#073C3D] text-[#073C3D] hover:bg-[#073C3D] hover:text-white font-semibold text-sm px-6 py-3 rounded-sm transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Asymmetric Editorial Photo Collage */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 md:gap-5">
            <div className="col-span-12 aspect-[16/10] overflow-hidden rounded-sm">
              <ResortImage
                src="/images/resort/main-exterior.jpg"
                alt="SEREVA resort exterior and tropical courtyard"
                tone="teal"
                aspectLabel="Resort Exterior · 1600 × 1000"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-6 aspect-[4/3] overflow-hidden rounded-sm">
              <ResortImage
                src="/images/resort/infinity-pool.jpg"
                alt="SEREVA infinity pool overlooking the ocean"
                tone="midnight"
                aspectLabel="Infinity Pool · 1200 × 900"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-6 aspect-[4/3] overflow-hidden rounded-sm">
              <ResortImage
                src="/images/rooms/ocean-suite/main.jpg"
                alt="SEREVA Ocean View Suite interior"
                tone="ivory"
                aspectLabel="Guest Suite · 1200 × 900"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ROOMS & SUITES */}
      <section className="bg-[#073C3D] text-white py-14 md:py-28">
        <div className="sereva-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
            <div>
              <p className="editorial-label text-[#E8D9B9] mb-3">
                Stay Beautifully
              </p>
              <h2 className="font-serif text-[32px] md:text-5xl text-white leading-tight">
                Your own private escape.
              </h2>
              <p className="mt-3 text-sm md:text-base text-[#F7F5EE]/85 max-w-xl">
                Discover thoughtfully designed spaces, each offering a different
                way to experience Sereva.
              </p>
            </div>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8D9B9] hover:text-[#D5B373] transition-colors whitespace-nowrap"
            >
              <span>Explore All Rooms</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex md:grid overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid-cols-2 lg:grid-cols-4 md:gap-6">
            {featuredRooms.map((room) => (
              <article
                key={room.id}
                className="w-[82vw] sm:w-[68vw] md:w-auto shrink-0 snap-start bg-[#F7F5EE] text-[#172B2C] rounded-sm overflow-hidden flex flex-col group"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ResortImage
                    src={room.images[0].src}
                    alt={room.images[0].alt}
                    tone="teal"
                    aspectLabel={`${room.name} · 1200 × 900`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif text-[26px] leading-snug text-[#172B2C]">
                      {room.name}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-[#657370]">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#073C3D]" />
                        Up to {room.maxTotalGuests}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="w-4 h-4 text-[#073C3D]" />
                        {room.sizeSqm} m²
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm text-[#657370]">
                      {room.bedConfiguration} · {room.amenities[0]}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E3E0D7]">
                    <div className="flex items-baseline justify-between mb-4">
                      <span className="text-xs uppercase tracking-wider text-[#657370] font-medium">
                        From
                      </span>
                      <span className="font-serif text-3xl font-medium text-[#073C3D]">
                        {formatUsdFromCents(room.baseNightlyRateCents)}
                        <span className="text-xs font-sans text-[#657370]">
                          {" "}
                          / night
                        </span>
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        href={`/rooms/${room.slug}`}
                        className="inline-flex items-center justify-center border border-[#073C3D] text-[#073C3D] hover:bg-[#073C3D] hover:text-white text-xs md:text-sm font-semibold py-3 px-3 rounded-sm transition-colors"
                      >
                        View Room
                      </Link>
                      <Link
                        href={`/booking?room=${room.slug}`}
                        className="inline-flex items-center justify-center bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] text-xs md:text-sm font-semibold py-3 px-3 rounded-sm transition-colors"
                      >
                        Book Your Stay
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DINING EXPERIENCE */}
      <section className="bg-[#F7F5EE] py-20 md:py-28">
        <div className="sereva-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="editorial-label text-[#073C3D]">
              Flavours &amp; Experiences
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#172B2C] leading-tight">
              Taste the extraordinary.
            </h2>
            <p className="text-base text-[#657370] leading-relaxed">
              Discover inspired dining, seasonal ingredients and unforgettable
              moments around the table—from sunlit oceanfront breakfasts to
              candlelit coastal dinners.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { href: "/dining/signature-restaurant", label: "Signature Restaurant" },
                { href: "/dining/oceanfront-breakfast", label: "Oceanfront Breakfast" },
                { href: "/dining/poolside-lounge", label: "Poolside Lounge" },
                { href: "/dining/private-dining", label: "Private Dining" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-3.5 bg-white border border-[#E3E0D7] hover:border-[#073C3D] rounded-sm text-sm font-medium text-[#172B2C] flex items-center justify-between transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#073C3D]" />
                </Link>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/dining"
                className="inline-flex items-center gap-2 bg-[#073C3D] hover:bg-[#052D2F] text-white font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
              >
                <span>Explore Dining</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 aspect-[16/10] overflow-hidden rounded-sm">
            <ResortImage
              src="/images/dining/signature-restaurant.jpg"
              alt="Kora Signature Restaurant overlooking the ocean at sunset"
              tone="midnight"
              aspectLabel="Signature Dining · 1600 × 1000"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="relative bg-[#09232D] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <ResortImage
            src="/images/resort/infinity-pool.jpg"
            alt="SEREVA infinity pool and ocean horizon"
            tone="midnight"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09232D]/70 via-[#09232D]/35 to-[#09232D]/20" />
        </div>

        <div className="relative z-10 sereva-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="editorial-label text-[#E8D9B9]">Resort Amenities</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight">
              Every detail,
              <br />
              thoughtfully considered.
            </h2>
            <p className="text-base text-white/90 leading-relaxed">
              From our oceanfront infinity pool to quiet garden pavilions,
              every space is designed for effortless restoration.
            </p>
            <Link
              href="/amenities"
              className="inline-flex items-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
            >
              <span>Explore Amenities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {AMENITY_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-[#073C3D]/85 backdrop-blur-xs rounded-sm p-5 flex flex-col items-start gap-3"
                >
                  <Icon className="w-6 h-6 text-[#D5B373]" strokeWidth={1.5} />
                  <span className="text-[15px] font-medium text-white">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section className="bg-white py-20 md:py-28">
        <div className="sereva-container">
          <div className="mb-12">
            <p className="editorial-label text-[#073C3D] mb-3">
              Curated Packages
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#172B2C] leading-tight">
              A little more
              <br />
              to look forward to.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto overflow-hidden rounded-sm">
              <ResortImage
                src="/images/offers/extended-escape.jpg"
                alt="SEREVA resort at sunset"
                tone="teal"
                aspectLabel="Offers Campaign · 1600 × 1000"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              {SPECIAL_OFFERS.map((offer) => (
                <Link
                  key={offer.id}
                  href={`/offers/${offer.slug}`}
                  className="group p-7 bg-[#F7F5EE] border border-[#E3E0D7] border-l-2 border-l-[#D5B373] hover:border-[#073C3D] rounded-sm flex items-center justify-between gap-6 transition-colors"
                >
                  <div>
                    <span className="editorial-label text-[#073C3D]">
                      {offer.badge}
                    </span>
                    <h3 className="font-serif text-[28px] leading-snug text-[#172B2C] mt-1">
                      {offer.title}
                    </h3>
                    <p className="text-sm text-[#172B2C]/80 mt-1.5 leading-relaxed">
                      {offer.summary}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#073C3D] shrink-0 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THE ART OF STAYING WELL (Replaces Testimonials) */}
      <section className="bg-[#F7F5EE] py-14 md:py-28 border-t border-[#E3E0D7]">
        <div className="sereva-container">
          <div className="max-w-2xl mb-10 md:mb-14">
            <p className="editorial-label text-[#073C3D] mb-3">
              The Sereva Ethos
            </p>
            <h2 className="font-serif text-[32px] md:text-5xl text-[#172B2C]">
              The art of staying well.
            </h2>
          </div>

          <div className="flex md:grid overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid-cols-3 md:gap-8">
            {[
              {
                title: "Space to Unwind.",
                desc: "Generous architectural proportions, private terraces, and quiet courtyards designed so you never feel rushed.",
                img: "/images/spa/relaxation-lounge.jpg",
              },
              {
                title: "Moments to Remember.",
                desc: "From sunrise yoga over the tide to candlelit coastal dinners, every experience is paced around presence.",
                img: "/images/experiences/sunset-relaxation.jpg",
              },
              {
                title: "Thoughtful Details.",
                desc: "Organic coastal linen, honed natural stone, and warm botanical rituals curated for effortless comfort.",
                img: "/images/resort/architectural-pathways.jpg",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="w-[80vw] sm:w-[65vw] md:w-auto shrink-0 snap-start space-y-4"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-sm">
                  <ResortImage
                    src={item.img}
                    alt={item.title}
                    tone="teal"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-serif text-2xl text-[#172B2C]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#657370] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL BOOKING CTA */}
      <section className="relative bg-[#09232D] text-white py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ResortImage
            src="/images/resort/final-cta-terrace.jpg"
            alt="Private resort terrace at sunset overlooking the ocean"
            tone="midnight"
            aspectLabel="Final CTA · 1920 × 1080"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09232D]/75 via-[#09232D]/30 to-transparent" />
        </div>

        <div className="relative z-10 sereva-container">
          <div className="max-w-xl">
            <p className="editorial-label text-[#E8D9B9] mb-3">
              Plan Your Escape
            </p>
            <h2 className="font-serif text-4xl md:text-6xl text-white leading-tight drop-shadow-sm">
              Your next escape
              <br />
              <span className="italic text-[#E8D9B9]">awaits.</span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-white/95 drop-shadow-sm">
              Make room for extraordinary moments.
            </p>
            <div className="mt-8">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm md:text-base px-8 py-4 rounded-sm transition-colors shadow-md"
              >
                <span>Book Your Stay</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <NewsletterSection />

      {/* FOOTER */}
      <SiteFooter />
    </div>
  );
}
