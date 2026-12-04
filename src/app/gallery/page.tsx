"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";
import { GALLERY_ITEMS } from "@/data/gallery";

const CATEGORIES = [
  "All",
  "Architecture",
  "Rooms & Suites",
  "Pool & Beach",
  "Dining",
  "Spa & Wellness",
  "Experiences",
] as const;

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filtered.length]);

  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-16 md:py-24">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">Visual Story</p>
          <h1 className="font-serif text-4xl md:text-6xl text-white">
            Resort Gallery
          </h1>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="sereva-container">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-sm text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#073C3D] text-white"
                    : "bg-white border border-[#E3E0D7] text-[#172B2C] hover:border-[#073C3D]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left bg-white border border-[#E3E0D7] rounded-sm overflow-hidden cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ResortImage
                    src={item.src}
                    alt={item.alt}
                    tone="teal"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] uppercase tracking-widest text-[#073C3D] font-semibold">
                    {item.category}
                  </span>
                  <p className="text-sm text-[#172B2C] mt-1">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          className="fixed inset-0 z-50 bg-[#09232D]/95 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 text-white hover:text-[#D5B373] p-2 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex(
                (lightboxIndex - 1 + filtered.length) % filtered.length
              )
            }
            aria-label="Previous image"
            className="text-white hover:text-[#D5B373] p-3 cursor-pointer"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <div className="max-w-4xl w-full space-y-3 text-center">
            <div className="aspect-[16/10] overflow-hidden rounded-sm bg-[#073C3D]">
              <ResortImage
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                tone="teal"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-sm text-[#E8D9B9]">
              {filtered[lightboxIndex].caption}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((lightboxIndex + 1) % filtered.length)
            }
            aria-label="Next image"
            className="text-white hover:text-[#D5B373] p-3 cursor-pointer"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>
      )}
    </PageShell>
  );
}
