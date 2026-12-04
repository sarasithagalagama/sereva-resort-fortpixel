"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SerevaLogo } from "@/components/brand/SerevaLogo";

interface SiteHeaderProps {
  transparentOverHero?: boolean;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/dining", label: "Dining" },
  { href: "/spa", label: "Spa & Wellness" },
  { href: "/experiences", label: "Experiences" },
  { href: "/offers", label: "Offers" },
  { href: "/gallery", label: "Gallery" },
];

export function SiteHeader({ transparentOverHero = false }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`w-full z-40 ${
        transparentOverHero
          ? "relative bg-transparent"
          : "relative bg-[#073C3D] border-b border-white/10"
      }`}
    >
      <div className="sereva-container flex items-center justify-between h-16 md:h-24">
        <Link href="/" aria-label="SEREVA Home" className="shrink-0">
          <SerevaLogo variant="white" showSubtitle={!transparentOverHero ? true : true} compact={false} className="hidden md:inline-flex" />
          <SerevaLogo variant="white" showSubtitle={false} compact className="inline-flex md:hidden" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm xl:text-[15px] font-medium text-white/90 hover:text-[#E8D9B9] transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop & Mobile Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/booking"
            className="inline-flex items-center justify-center rounded-sm bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-xs md:text-sm px-4 py-2.5 md:px-6 md:py-3 transition-colors whitespace-nowrap"
          >
            <span className="hidden md:inline">Book Your Stay</span>
            <span className="md:hidden">Book Stay</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#073C3D] border-t border-white/10 px-4 py-6 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 px-2 text-base font-medium text-white hover:text-[#E8D9B9] border-b border-white/5"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-2">
            <Link
              href="/my-stay"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-2 text-sm text-[#E8D9B9] hover:text-white"
            >
              My Stay Planner
            </Link>
            <Link
              href="/availability"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-2 text-sm text-[#E8D9B9] hover:text-white"
            >
              Check Availability
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
