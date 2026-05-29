"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Calendar, MapPin } from "lucide-react";
import { upcomingEvents } from "@/data/events";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function EventsSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = upcomingEvents.length;

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [paused, next, total]);

  if (total === 0) return null;

  return (
    <section id="events" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading title="What's Happening Next?" subtitle="Stay connected with upcoming MUIS events." />

        <div
          className="group relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-2xl">
            <motion.div
              className="flex"
              animate={{ x: `-${current * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {upcomingEvents.map((event) => (
                <article
                  key={event.slug}
                  className="w-full shrink-0 px-2"
                >
                  <div className="grid gap-6 rounded-2xl border border-muis-navy/10 bg-white p-6 shadow-sm md:grid-cols-2 lg:gap-10">
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-muis-off-white">
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-muis-navy to-muis-navy-dark text-white/30">
                        <Calendar className="h-16 w-16" />
                      </div>
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="mb-2 flex flex-wrap items-center gap-3 caption text-muis-navy/70">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-muis-gold" />
                          {formatDate(event.date)} · {event.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4 text-muis-gold" />
                          {event.location}
                        </span>
                      </div>
                      <h3 className="h3 mb-3 text-muis-navy">{event.title}</h3>
                      <p className="body-text mb-6 text-muis-navy/80">{event.blurb}</p>
                      <Button href={`/events/${event.slug}`} variant="primary" size="sm" className="self-start">
                        View Details
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>

          {total > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute top-1/2 -left-4 z-10 hidden -translate-y-1/2 rounded-full bg-white p-2 shadow-lg opacity-0 transition-opacity group-hover:opacity-100 hover:bg-muis-gold-soft focus-visible:opacity-100 lg:flex"
                aria-label="Previous event"
              >
                <ChevronLeft className="h-5 w-5 text-muis-navy" />
              </button>
              <button
                onClick={next}
                className="absolute top-1/2 -right-4 z-10 hidden -translate-y-1/2 rounded-full bg-white p-2 shadow-lg opacity-0 transition-opacity group-hover:opacity-100 hover:bg-muis-gold-soft focus-visible:opacity-100 lg:flex"
                aria-label="Next event"
              >
                <ChevronRight className="h-5 w-5 text-muis-navy" />
              </button>
              <div className="mt-6 flex justify-center gap-2">
                {upcomingEvents.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === current ? "w-8 bg-muis-gold" : "w-2 bg-muis-navy/20"
                    }`}
                    aria-label={`Go to event ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-10 text-center">
          <Button href="/events/upcoming" variant="secondary">
            See All Events
          </Button>
        </div>
      </div>
    </section>
  );
}
