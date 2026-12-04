import React from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { RoomDetailClient } from "@/components/rooms/RoomDetailClient";
import { ROOMS, getRoomBySlug } from "@/data/rooms";

export function generateStaticParams() {
  return ROOMS.map((room) => ({ slug: room.slug }));
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  return (
    <PageShell>
      <RoomDetailClient room={room} />
    </PageShell>
  );
}
