import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sereva.fortpixel.com"),
  title: {
    default: "SEREVA — Luxury Resort & Spa | Somewhere beyond the ordinary.",
    template: "%s | SEREVA — Luxury Resort & Spa",
  },
  description:
    "SEREVA is a luxury coastal resort and spa concept by FortPixel. Discover thoughtfully designed suites, private pool villas, oceanfront dining, and restorative wellness.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sereva.fortpixel.com/",
    siteName: "SEREVA — Luxury Resort & Spa",
    title: "SEREVA — Luxury Resort & Spa",
    description:
      "Somewhere beyond the ordinary. A luxury hospitality website and reservation experience by FortPixel.",
    images: [
      {
        url: "/images/og/sereva-og.jpg",
        width: 1200,
        height: 630,
        alt: "SEREVA Luxury Resort & Spa",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F5EE] text-[#172B2C] font-sans selection:bg-[#D5B373]/30 selection:text-[#073C3D]">
        {children}
      </body>
    </html>
  );
}
