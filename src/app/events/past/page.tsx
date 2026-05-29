"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Trophy } from "lucide-react";
import { pastEvents } from "@/data/events";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categories = [...new Set(pastEvents.map((e) => e.category))];
const years = [...new Set(pastEvents.map((e) => new Date(e.date).getFullYear()))];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function PastEventsPage() {
  const [yearFilter, setYearFilter] = useState<number | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<string | "all">("all");

  const filtered = pastEvents.filter((e) => {
    const yearMatch = yearFilter === "all" || new Date(e.date).getFullYear() === yearFilter;
    const catMatch = categoryFilter === "all" || e.category === categoryFilter;
    return yearMatch && catMatch;
  });

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading title="Past Events" subtitle="Browse our archive of community gatherings and programs." align="left" />

        <div className="mb-8 flex flex-wrap gap-4">
          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value === "all" ? "all" : Number(e.target.value))}
            className="rounded-lg border border-muis-navy/20 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-muis-gold"
            aria-label="Filter by year"
          >
            <option value="all">All Years</option>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-muis-navy/20 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-muis-gold"
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((event) => (
            <article
              key={event.slug}
              className="rounded-2xl border border-muis-navy/10 bg-white/80 p-6 opacity-90"
            >
              <span className="caption rounded bg-muis-navy/10 px-2 py-0.5 text-muis-navy/60">
                Archived
              </span>
              <h2 className="h3 mt-2 mb-2 text-muis-navy">
                <Link href={`/events/${event.slug}`} className="hover:text-muis-gold">
                  {event.title}
                </Link>
              </h2>
              <p className="caption mb-3 flex items-center gap-1 text-muis-navy/60">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(event.date)}
              </p>
              <p className="body-text text-muis-navy/70">{event.blurb}</p>
              {event.winners && (
                <ul className="mt-4 space-y-1">
                  {event.winners.map((w) => (
                    <li key={w} className="flex items-center gap-2 text-sm text-muis-gold">
                      <Trophy className="h-4 w-4" />
                      {w}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
