import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, MapPin, Download, ArrowLeft } from "lucide-react";
import { events } from "@/data/events";
import { Button } from "@/components/ui/Button";
import { EventCountdown } from "@/components/events/EventCountdown";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  return { title: event?.title ?? "Event" };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) notFound();

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <Link
          href={event.isPast ? "/events/past" : "/events/upcoming"}
          className="mb-8 inline-flex items-center gap-2 text-sm text-muis-navy/70 hover:text-muis-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {event.isPast ? "Past" : "Upcoming"} Events
        </Link>

        <div
          className={`mb-8 aspect-video rounded-2xl ${
            event.isPast
              ? "bg-gradient-to-br from-muis-navy/40 to-muis-navy/60 grayscale"
              : "bg-gradient-to-br from-muis-gold/40 to-muis-navy/50"
          }`}
        />

        {event.isPast && (
          <span className="caption mb-4 inline-block rounded bg-muis-navy/10 px-3 py-1 text-muis-navy/60">
            Archived Event
          </span>
        )}

        <h1 className="h1 mb-4 text-muis-navy">{event.title}</h1>

        <div className="mb-6 flex flex-wrap gap-4 caption text-muis-navy/70">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4 text-muis-gold" />
            {formatDate(event.date)} · {event.time}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4 text-muis-gold" />
            {event.location}
          </span>
        </div>

        {!event.isPast && <EventCountdown targetDate={event.date} />}

        <p className="body-text mb-8 text-muis-navy/80">{event.description}</p>

        {event.resources && event.resources.length > 0 && (
          <div className="mb-8">
            <h2 className="h3 mb-4 text-muis-navy">Resources</h2>
            <ul className="space-y-2">
              {event.resources.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    className="inline-flex items-center gap-2 rounded-lg border border-muis-navy/10 px-4 py-2 text-sm text-muis-navy hover:bg-muis-gold-soft"
                  >
                    <Download className="h-4 w-4 text-muis-gold" />
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {event.winners && (
          <div className="mb-8 rounded-xl bg-muis-gold-soft p-6">
            <h2 className="h3 mb-4 text-muis-navy">Winners</h2>
            <ul className="space-y-2">
              {event.winners.map((w) => (
                <li key={w} className="font-semibold text-muis-navy">{w}</li>
              ))}
            </ul>
          </div>
        )}

        {!event.isPast && (
          <Button href="/login" variant="secondary">
            RSVP (Login Required)
          </Button>
        )}
      </div>
    </div>
  );
}
