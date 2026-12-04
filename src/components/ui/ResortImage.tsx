"use client";

import React, { useState } from "react";
import { SerevaMonogram } from "@/components/brand/SerevaLogo";

interface ResortImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  aspectLabel?: string;
  tone?: "teal" | "midnight" | "ivory";
}

export function ResortImage({
  src,
  alt,
  className = "",
  priority = false,
  aspectLabel,
  tone = "teal",
}: ResortImageProps) {
  const [failed, setFailed] = useState(false);

  const bgByTone = {
    teal: "bg-[#073C3D] text-[#E8D9B9]",
    midnight: "bg-[#09232D] text-[#E8D9B9]",
    ivory: "bg-[#E8E4D9] text-[#172B2C]",
  }[tone];

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden p-6 text-center ${bgByTone} ${className}`}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 30%, rgba(213,179,115,0.35), transparent 60%)",
          }}
        />
        <SerevaMonogram className="w-10 h-10 mb-3 opacity-60" color="#D5B373" />
        <p className="relative z-10 font-serif text-base md:text-lg max-w-xs opacity-90">
          {alt}
        </p>
        {aspectLabel && (
          <span className="relative z-10 mt-2 text-[10px] tracking-[0.2em] uppercase opacity-60">
            {aspectLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
