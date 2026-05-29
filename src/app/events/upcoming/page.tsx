import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { upcomingEvents } from "@/data/events";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Upcoming Events" };

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function UpcomingEventsPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading title="Upcoming Events" subtitle="Join us at our next gatherings and programs." align="left" />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {upcomingEvents.map((event) => (
            <article
              key={event.slug}
              className="overflow-hidden rounded-2xl border border-muis-navy/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="aspect-video bg-gradient-to-br from-muis-gold/30 to-muis-navy/40" />
              <div className="p-6">
                <span className="caption rounded-full bg-muis-gold/20 px-3 py-1 text-muis-navy">
                  {event.category}
                </span>
                <h2 className="h3 mt-3 mb-2 text-muis-navy">
                  <Link href={`/events/${event.slug}`} className="hover:text-muis-gold">
                    {event.title}
                  </Link>
                </h2>
                <div className="caption mb-3 space-y-1 text-muis-navy/70">
                  <p className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-muis-gold" />
                    {formatDate(event.date)} · {event.time}
                  </p>
                  <p className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-muis-gold" />
                    {event.location}
                  </p>
                </div>
                <p className="body-text mb-4 text-muis-navy/80">{event.blurb}</p>
                <Button href={`/events/${event.slug}`} variant="primary" size="sm">
                  View Details
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
