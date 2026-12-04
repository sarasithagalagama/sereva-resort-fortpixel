import React from "react";
import { PageShell } from "@/components/layout/PageShell";

export default function TermsPage() {
  return (
    <PageShell>
      <div className="sereva-container py-14 md:py-20 max-w-3xl space-y-6">
        <p className="editorial-label text-[#073C3D]">Legal &amp; Disclosure</p>
        <h1 className="font-serif text-4xl md:text-5xl text-[#172B2C]">
          Terms of Use
        </h1>
        <p className="text-sm text-[#657370] leading-relaxed">
          This website is an independent luxury hospitality design and
          engineering demonstration created by FortPixel. All accommodation
          names, rates, availability, and experiences are illustrative.
        </p>
      </div>
    </PageShell>
  );
}
