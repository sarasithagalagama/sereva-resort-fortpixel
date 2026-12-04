import { JournalArticle } from "@/types/resort";

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "art-of-slower-escape",
    slug: "the-art-of-a-slower-escape",
    title: "The Art of a Slower Escape",
    category: "Philosophy",
    readingTime: "4 min read",
    publishedLabel: "Editorial Essay",
    excerpt:
      "Why the most memorable journeys are measured not by itineraries, but by unhurried mornings and quiet horizons.",
    image: "/images/journal/slower-escape.webp",
    content: [
      "Modern travel often arrives with a schedule. Yet the moments we carry home from the coast are rarely the ones we planned by the hour—they are the quiet minutes watching light shift across the water.",
      "At Sereva, architecture and hospitality are paced around stillness. Wide terraces, shaded courtyards, and unhurried dining invite guests to set their own rhythm.",
      "When space is given room to breathe, rest becomes effortless.",
    ],
    relatedRoomSlug: "ocean-view-suite",
    relatedExperienceSlug: "private-beach-escape",
  },
  {
    id: "designing-spaces-around-rest",
    slug: "designing-spaces-around-rest",
    title: "Designing Spaces Around Rest",
    category: "Architecture",
    readingTime: "5 min read",
    publishedLabel: "Design Notes",
    excerpt:
      "Natural stone, warm timber, and soft linen—how tactile materials shape a sense of calm.",
    image: "/images/journal/spaces-around-rest.webp",
    content: [
      "Every material at Sereva was chosen for how it ages in salt air and sunlight. Honed limestone cools underfoot, while warm teak frames the ocean horizon.",
      "Rather than competing with the landscape, the interiors recede—allowing the sound of the tide and filtered tropical light to take center stage.",
    ],
    relatedRoomSlug: "private-pool-villa",
    relatedExperienceSlug: "tropical-garden-discovery",
  },
  {
    id: "guide-to-ideal-resort-stay",
    slug: "a-guide-to-your-ideal-resort-stay",
    title: "A Guide to Your Ideal Resort Stay",
    category: "Hospitality",
    readingTime: "4 min read",
    publishedLabel: "Guest Guide",
    excerpt:
      "From choosing between a garden sanctuary and a private pool villa to pacing your days by the sea.",
    image: "/images/journal/ideal-stay.webp",
    content: [
      "Whether you are traveling for quiet solitude, a celebration for two, or a family gathering, selecting the right space sets the tone for your entire stay.",
      "Our My Stay planner allows you to pair your preferred accommodation with dining, wellness, and coastal experiences before you even arrive.",
    ],
    relatedRoomSlug: "family-residence",
    relatedExperienceSlug: "poolside-relaxation",
  },
  {
    id: "finding-time-for-wellness",
    slug: "finding-time-for-wellness",
    title: "Finding Time for Wellness",
    category: "Wellness",
    readingTime: "4 min read",
    publishedLabel: "Wellness Journal",
    excerpt:
      "Gentle movement at sunrise, botanical rituals, and the restorative power of coastal air.",
    image: "/images/journal/finding-wellness.webp",
    content: [
      "Wellness at Sereva is never prescriptive. It begins with a deep breath on an open-air pavilion and continues through unhurried spa rituals.",
      "By pairing natural botanicals with quiet architectural sanctuaries, the spa invites you to return to yourself.",
    ],
    relatedRoomSlug: "honeymoon-retreat",
    relatedExperienceSlug: "morning-yoga",
  },
  {
    id: "beauty-of-oceanfront-dining",
    slug: "the-beauty-of-oceanfront-dining",
    title: "The Beauty of Oceanfront Dining",
    category: "Culinary",
    readingTime: "3 min read",
    publishedLabel: "Culinary Notes",
    excerpt:
      "Seasonal coastal ingredients, wood-fired simplicity, and tables set beneath the evening sky.",
    image: "/images/journal/oceanfront-dining.webp",
    content: [
      "Great coastal dining needs little ornament. Freshly caught seafood, bright citrus, and herbs from the resort garden speak for themselves when prepared over open flame.",
      "As dusk settles over the infinity pool, Kora becomes a gathering place for conversation and unhurried courses.",
    ],
    relatedRoomSlug: "the-sereva-residence",
    relatedExperienceSlug: "sunset-dining",
  },
];

export function getJournalBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
