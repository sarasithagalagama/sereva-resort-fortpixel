"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="bg-[#F7F5EE] py-16 md:py-24 border-t border-[#E3E0D7]">
      <div className="sereva-container max-w-4xl text-center">
        <p className="editorial-label text-[#073C3D] mb-3">
          Journal &amp; Seasonal Notes
        </p>
        <h2 className="font-serif text-3xl md:text-5xl text-[#172B2C] leading-tight">
          A little inspiration
          <br />
          <span className="italic text-[#073C3D]">for your next escape.</span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-[#657370] max-w-xl mx-auto">
          Receive seasonal stories, culinary notes, and quiet coastal escapes
          from Sereva.
        </p>

        {submitted ? (
          <div className="mt-8 inline-flex items-center gap-2.5 px-5 py-3 bg-white border border-[#E3E0D7] rounded-sm text-sm text-[#073C3D]">
            <CheckCircle2 className="w-4 h-4 text-[#D5B373]" />
            <span>
              Thank you. This is a portfolio preview—no actual newsletter
              subscription was submitted.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 bg-white border border-[#E3E0D7] rounded-sm px-4 py-3 text-sm text-[#172B2C] placeholder:text-[#657370] focus:outline-none focus:border-[#073C3D]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#D5B373] hover:bg-[#E8D9B9] text-[#073C3D] font-semibold text-sm px-6 py-3 rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Subscribe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
        <p className="mt-3 text-xs text-[#657370]">
          Portfolio concept demonstration · No external mailing list is connected.
        </p>
      </div>
    </section>
  );
}
