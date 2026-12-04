import React from "react";

interface SerevaLogoProps {
  variant?: "white" | "teal" | "gold";
  showSubtitle?: boolean;
  compact?: boolean;
  className?: string;
}

export function SerevaMonogram({
  className = "w-8 h-8",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="1"
        stroke={color}
        strokeWidth="1.25"
        strokeOpacity="0.55"
      />
      <path
        d="M25.5 13.5C24.2 11.8 22.1 11 19.8 11C16.1 11 13.5 13.1 13.5 15.8C13.5 18.8 16.5 19.9 20.2 20.8C23.9 21.7 26.5 22.9 26.5 26C26.5 28.9 23.8 31 19.9 31C17.1 31 14.7 29.9 13.3 28"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <line
        x1="9"
        y1="20.5"
        x2="31"
        y2="20.5"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.4"
      />
    </svg>
  );
}

export function SerevaLogo({
  variant = "white",
  showSubtitle = true,
  compact = false,
  className = "",
}: SerevaLogoProps) {
  const palette = {
    white: {
      primary: "#FFFFFF",
      accent: "#D5B373",
      subtitle: "#E8D9B9",
    },
    teal: {
      primary: "#073C3D",
      accent: "#073C3D",
      subtitle: "#657370",
    },
    gold: {
      primary: "#D5B373",
      accent: "#D5B373",
      subtitle: "#E8D9B9",
    },
  }[variant];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <SerevaMonogram
        className={compact ? "w-7 h-7" : "w-9 h-9"}
        color={palette.accent}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif tracking-[0.24em] font-medium ${
            compact ? "text-lg" : "text-xl md:text-2xl"
          }`}
          style={{ color: palette.primary }}
        >
          SEREVA
        </span>
        {showSubtitle && (
          <span
            className="text-[9px] md:text-[10px] tracking-[0.28em] uppercase font-sans font-medium mt-1"
            style={{ color: palette.subtitle }}
          >
            Luxury Resort &amp; Spa
          </span>
        )}
      </div>
    </div>
  );
}
