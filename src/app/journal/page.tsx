import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";
import { JOURNAL_ARTICLES } from "@/data/journal";

export default function JournalPage() {
  return (
    <PageShell>
      <section className="bg-[#073C3D] text-white py-16 md:py-24">
        <div className="sereva-container">
          <p className="editorial-label text-[#E8D9B9] mb-3">The Journal</p>
          <h1 className="font-serif text-4xl md:text-6xl text-white">
            Notes on slower living.
          </h1>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="sereva-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-[#E3E0D7] rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[3/2] overflow-hidden">
                <ResortImage
                  src={article.image}
                  alt={article.title}
                  tone="teal"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="editorial-label text-[#073C3D]">
                    {article.category} · {article.readingTime}
                  </span>
                  <h2 className="font-serif text-2xl text-[#172B2C] mt-2">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#657370] mt-2">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={`/journal/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#073C3D] hover:text-[#D5B373]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
