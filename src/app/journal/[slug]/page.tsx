import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ResortImage } from "@/components/ui/ResortImage";
import { JOURNAL_ARTICLES, getJournalBySlug } from "@/data/journal";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getJournalBySlug(slug);
  if (!article) notFound();

  return (
    <PageShell>
      <article className="sereva-container py-12 md:py-16 max-w-3xl space-y-8">
        <div>
          <Link
            href="/journal"
            className="text-xs text-[#073C3D] hover:underline"
          >
            ← Back to Journal
          </Link>
          <p className="editorial-label text-[#073C3D] mt-4">
            {article.category} · {article.readingTime}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#172B2C] mt-2">
            {article.title}
          </h1>
        </div>

        <div className="aspect-[16/10] overflow-hidden rounded-sm">
          <ResortImage
            src={article.image}
            alt={article.title}
            priority
            tone="teal"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5 text-base text-[#172B2C] leading-relaxed">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="pt-8 border-t border-[#E3E0D7] flex flex-wrap gap-4">
          <Link
            href={`/rooms/${article.relatedRoomSlug}`}
            className="bg-[#073C3D] text-white text-xs font-semibold px-5 py-3 rounded-sm"
          >
            Explore Related Suite
          </Link>
          <Link
            href={`/experiences/${article.relatedExperienceSlug}`}
            className="border border-[#073C3D] text-[#073C3D] text-xs font-semibold px-5 py-3 rounded-sm"
          >
            Explore Related Experience
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
