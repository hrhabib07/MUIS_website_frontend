import { sponsors } from "@/data/sponsors";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ApplicationForm } from "@/components/forms/ApplicationForm";

export const metadata = { title: "Partners & Sponsors" };

const tiers = [
  {
    name: "Platinum",
    benefits: ["Logo on all event materials", "Dedicated social media feature", "VIP event access"],
  },
  {
    name: "Gold",
    benefits: ["Logo on website & banners", "Event naming rights", "Newsletter mention"],
  },
  {
    name: "Community",
    benefits: ["Website logo listing", "Community partnership badge", "Collaborative events"],
  },
];

export default function PartnersPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Partners & Sponsors"
          subtitle="Supporting our ummah, together."
        />

        <div className="mb-16 grid gap-8 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className="rounded-2xl border border-muis-navy/10 bg-white p-6 shadow-sm transition-all hover:scale-[1.02] hover:shadow-lg"
            >
              <h2 className="h3 mb-4 text-muis-gold">{tier.name}</h2>
              <ul className="space-y-2">
                {tier.benefits.map((b) => (
                  <li key={b} className="body-text flex items-start gap-2 text-muis-navy/80">
                    <span className="text-muis-gold">✦</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="h2 mb-8 text-center text-muis-navy">Current Partners</h2>
        <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sponsors.map((sponsor) => (
            <article
              key={sponsor.id}
              className="rounded-2xl border border-muis-navy/10 bg-muis-off-white p-6"
            >
              <span className="caption capitalize text-muis-gold">{sponsor.tier}</span>
              <h3 className="h3 mt-1 mb-2 text-muis-navy">{sponsor.name}</h3>
              <p className="body-text text-muis-navy/70">{sponsor.description}</p>
              {sponsor.website && (
                <Button href={sponsor.website} variant="ghost" size="sm" className="mt-4 px-0">
                  Visit Website →
                </Button>
              )}
            </article>
          ))}
        </div>

        <div className="mx-auto max-w-2xl rounded-2xl bg-muis-off-white p-8">
          <h2 className="h3 mb-4 text-center text-muis-navy">Become a Sponsor</h2>
          <ApplicationForm type="sponsor" title="Sponsor Inquiry" />
        </div>
      </div>
    </div>
  );
}
