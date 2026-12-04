import React from "react";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="sereva-container py-24 md:py-32 text-center space-y-5">
        <p className="editorial-label text-[#073C3D]">404 · Page Not Found</p>
        <h1 className="font-serif text-5xl md:text-6xl text-[#172B2C]">
          Beyond the horizon.
        </h1>
        <p className="text-sm text-[#657370] max-w-md mx-auto">
          The page you are looking for could not be found. Return to the resort
          homepage or explore our rooms and suites.
        </p>
        <div className="pt-4 flex justify-center gap-4">
          <Link
            href="/"
            className="bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-6 py-3 rounded-sm"
          >
            Return Home
          </Link>
          <Link
            href="/rooms"
            className="border border-[#073C3D] text-[#073C3D] font-semibold text-sm px-6 py-3 rounded-sm"
          >
            Explore Rooms
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
