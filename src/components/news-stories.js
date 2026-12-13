"use client";

import Image from "next/image";
import { useState } from "react";

const categories = ["All", "Achievements", "Events", "Notices"];

const stories = [
  {
    category: "Achievements",
    date: "Jan 2025",
    dateTime: "2025-01",
    title: "Peter Ubiebi wins the Lagos State teens tennis cup",
    excerpt:
      "Peter won the Lagos State Tournament Cup in Teens Lawn Tennis, a result that reflects his hard work and our supportive school community.",
    imageLabel: "Tennis champion",
    imageSrc: "/images/tennis.webp",
    imageAlt: "Student preparing to play tennis",
  },
  {
    category: "Events",
    date: "Sep 2026",
    dateTime: "2026-09",
    title: "Celebrating excellence: Accolades Assembly",
    excerpt:
      'We honoured our highest-achieving students and gave special character awards for honesty, responsibility and punctuality. "Overtaking is allowed!"',
    imageLabel: "Accolades Assembly",
    imageSrc: "/images/acheivments.webp",
    imageAlt: "Students holding certificates at an awards assembly",
  },
  {
    category: "Notices",
    date: "Mar 2026",
    dateTime: "2026-03",
    title: "Week of Prayers: a glorious conclusion",
    excerpt:
      "A note to parents on the final day, with Pastor Badru as guest speaker and a closing lesson from our Director, Mrs. Awolaja.",
    imageLabel: "Week of Prayers",
    imageSrc: "/images/prayer.webp",
    imageAlt: "Young students taking part in a prayer gathering",
  },
  {
    category: "Notices",
    date: "Jan 2026",
    dateTime: "2026-01",
    title: "Welcome to 2026: gratitude from TCC management",
    excerpt:
      "Management thanks parents, learners and staff, and looks ahead to better academics, character building and infrastructure.",
    imageSrc: "/images/parents-day.webp",
    imageAlt: "Parents and students celebrating together on Parents' Day",
  },
  {
    category: "Events",
    date: "Oct 2025",
    dateTime: "2025-10",
    title: "We celebrate World Teachers' Day",
    excerpt:
      'Under the 2025 theme "Recasting Teaching as a Collaborative Profession," our principal thanked teachers and the Director for her care.',
    imageLabel: "World Teachers' Day",
    imageSrc: "/images/teachers-day.webp",
    imageAlt: "Teachers celebrating World Teachers' Day",
  },
];

const categoryStyles = {
  Achievements: "bg-[#fff4cc] text-[#6b4e00]",
  Events: "bg-[#e3e6ff] text-navy",
  Notices: "bg-[#e6f4ea] text-[#14532d]",
};

function CategoryTag({ category }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-extrabold ${
        categoryStyles[category]
      }`}
    >
      {category}
    </span>
  );
}

export default function NewsStories() {
  const [activeCategory, setActiveCategory] = useState("All");
  const visibleStories =
    activeCategory === "All"
      ? stories
      : stories.filter((story) => story.category === activeCategory);

  return (
    <section aria-labelledby="all-stories-heading" className="pb-12 pt-0 sm:pb-16">
      <div className="page-width">
        <h2 className="display-heading mb-5" id="all-stories-heading">
          All stories
        </h2>
        <div
          aria-label="Filter stories by category"
          className="mb-6 flex flex-wrap gap-2"
          role="group"
        >
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
                activeCategory === category
                  ? "border-navy bg-navy text-white"
                  : "border-navy bg-white text-navy hover:bg-soft"
              }`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleStories.map((story) => (
            <article
              className="flex flex-col overflow-hidden rounded-xl border border-line bg-white"
              key={story.title}
            >
              <div className="relative aspect-[16/9] bg-soft">
                <Image
                  alt={story.imageAlt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  src={story.imageSrc}
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted">
                  <CategoryTag category={story.category} />
                  <time dateTime={story.dateTime}>{story.date}</time>
                </div>
                <h3 className="mb-2 text-lg">{story.title}</h3>
                <p className="mb-0 text-sm text-muted">{story.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
