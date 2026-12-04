"use client";

import React, { useEffect, useState } from "react";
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

const MOBILE_DRAWER_LINKS = [
  ...NAV_LINKS,
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ transparentOverHero = false }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`w-full z-40 relative ${
        transparentOverHero
          ? "bg-gradient-to-b from-[#073C3D]/80 via-[#073C3D]/35 to-transparent"
          : "bg-[#073C3D] border-b border-white/10"
      }`}
    >
      <div className="sereva-container flex items-center justify-between h-[68px] md:h-24 gap-2.5">
        {/* Single responsive logo */}
        <Link href="/" aria-label="SEREVA Home" className="shrink-0">
          <SerevaLogo />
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
              className="text-[15px] font-medium text-white hover:text-[#E8D9B9] transition-colors whitespace-nowrap drop-shadow-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop & Mobile Actions */}
        <div className="flex items-center gap-2.5 md:gap-3 shrink-0">
          <Link
            href="/booking"
            className="inline-flex items-center justify-center rounded-sm bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-xs md:text-sm h-11 md:h-auto px-4 md:px-6 md:py-3 transition-colors whitespace-nowrap"
          >
            <span className="hidden md:inline">Book Your Stay</span>
            <span className="md:hidden">Book Stay</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[5px] bg-[#073C3D]/90 border border-[#D5B373]/50 hover:border-[#D5B373] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X size={24} strokeWidth={2} color="#F7F5EE" />
            ) : (
              <Menu size={24} strokeWidth={2} color="#F7F5EE" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-0 z-50 bg-[#073C3D] text-[#F7F5EE] flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/15">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                aria-label="SEREVA Home"
              >
                <SerevaLogo />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[5px] bg-[#052D2F] border border-[#D5B373]/50 cursor-pointer"
              >
                <X size={24} strokeWidth={2} color="#F7F5EE" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation Links" className="mt-6 space-y-1">
              {MOBILE_DRAWER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 px-2 font-serif text-2xl text-[#F7F5EE] hover:text-[#D5B373] border-b border-white/10 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-8 space-y-3">
            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm h-12 rounded-sm transition-colors"
            >
              Book Your Stay
            </Link>
            <div className="flex items-center justify-between text-xs text-[#E8D9B9] pt-2">
              <Link href="/my-stay" onClick={() => setMobileOpen(false)}>
                My Stay Planner
              </Link>
              <Link href="/availability" onClick={() => setMobileOpen(false)}>
                Check Availability
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
