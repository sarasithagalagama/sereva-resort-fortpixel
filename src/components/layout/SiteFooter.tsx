"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { SerevaLogo } from "@/components/brand/SerevaLogo";

const FOOTER_GROUPS = [
  {
    title: "The Resort",
    links: [
      { href: "/rooms", label: "Rooms & Suites" },
      { href: "/dining", label: "Dining" },
      { href: "/spa", label: "Spa & Wellness" },
      { href: "/experiences", label: "Experiences" },
      { href: "/amenities", label: "Amenities" },
    ],
  },
  {
    title: "Explore",
    links: [
      { href: "/offers", label: "Special Offers" },
      { href: "/gallery", label: "Gallery" },
      { href: "/journal", label: "Journal" },
      { href: "/about", label: "Our Story" },
      { href: "/my-stay", label: "My Stay" },
    ],
  },
  {
    title: "Reservations & Info",
    links: [
      { href: "/availability", label: "Check Availability" },
      { href: "/booking", label: "Book Your Stay" },
      { href: "/contact", label: "Contact" },
      { href: "/faq", label: "FAQ" },
      { href: "/reservation-policy", label: "Reservation Policy" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Use" },
    ],
  },
];

export function SiteFooter() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <footer className="bg-[#073C3D] text-white border-t border-white/10">
      <div className="sereva-container py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="SEREVA Home">
              <SerevaLogo variant="white" showSubtitle />
            </Link>
            <p className="text-sm leading-relaxed text-[#F7F5EE]/80 max-w-sm">
              Somewhere beyond the ordinary. A place to pause, a world to
              discover—crafted as an independent luxury hospitality website
              concept by FortPixel.
            </p>
            <p className="text-xs text-[#E8D9B9]/80">
              Portfolio Concept · No real bookings or payments are processed.
            </p>
          </div>

          {/* Desktop Link Columns */}
          <div className="hidden md:grid md:col-span-8 md:grid-cols-3 gap-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="editorial-label text-[#E8D9B9] mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[15px] text-[#F7F5EE]/90 hover:text-[#D5B373] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Mobile Accordions */}
          <div className="md:hidden divide-y divide-white/10 border-t border-b border-white/10">
            {FOOTER_GROUPS.map((group) => {
              const isOpen = openGroup === group.title;
              return (
                <div key={group.title} className="py-3">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenGroup(isOpen ? null : group.title)
                    }
                    className="w-full flex items-center justify-between text-left py-1.5"
                    aria-expanded={isOpen}
                  >
                    <span className="editorial-label text-[#E8D9B9]">
                      {group.title}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#E8D9B9] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <ul className="pt-2 pb-1 space-y-2">
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="block py-1 text-sm text-[#F7F5EE]/85 hover:text-[#D5B373]"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#F7F5EE]/80">
          <p>
            SEREVA — Luxury Resort &amp; Spa. An independent luxury hospitality
            website concept by FortPixel.
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://fortpixel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8D9B9] hover:text-[#D5B373] underline underline-offset-4"
            >
              FortPixel
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
