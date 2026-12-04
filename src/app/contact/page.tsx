"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-16 md:py-20">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">Inquiries</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white">
            Contact Sereva
          </h1>
          <p className="mt-3 text-sm text-[#F7F5EE]/85 max-w-xl">
            SEREVA is an independent luxury hospitality concept by FortPixel. No
            real resort address, phone number, or email is operated.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="sereva-container max-w-2xl">
          {sent ? (
            <div className="bg-white border border-[#E3E0D7] rounded-sm p-8 flex items-center gap-3 text-sm text-[#073C3D]">
              <CheckCircle2 className="w-5 h-5 text-[#D5B373] shrink-0" />
              <span>
                Thank you. This is a portfolio demonstration—no message was
                transmitted externally.
              </span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="bg-white border border-[#E3E0D7] rounded-sm p-6 md:p-8 space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-[#172B2C] mb-1">
                  Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-[#E3E0D7] rounded-sm px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B2C] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full border border-[#E3E0D7] rounded-sm px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B2C] mb-1">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  className="w-full border border-[#E3E0D7] rounded-sm px-3.5 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-6 py-3 rounded-sm cursor-pointer"
              >
                Preview Inquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  );
}
