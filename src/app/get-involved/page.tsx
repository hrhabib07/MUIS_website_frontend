import Link from "next/link";
import { Users, HeartHandshake, Crown } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Get Involved" };

const options = [
  {
    href: "/get-involved/member",
    icon: Users,
    title: "Become a Member",
    description: "Join the MUIS family and access all programs, events, and community support.",
  },
  {
    href: "/get-involved/volunteer",
    icon: HeartHandshake,
    title: "Volunteer With Us",
    description: "Serve the community through event support, outreach, and leadership opportunities.",
  },
  {
    href: "/get-involved/executive",
    icon: Crown,
    title: "Executive Team",
    description: "Learn about leadership roles and meet the team guiding MUIS forward.",
  },
];

export default function GetInvolvedPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Get Involved"
          subtitle="Your place in the MUIS family awaits. Choose how you'd like to contribute."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {options.map((opt) => {
            const Icon = opt.icon;
            return (
              <Link
                key={opt.href}
                href={opt.href}
                className="group rounded-2xl border border-muis-navy/10 bg-white p-8 shadow-sm transition-all hover:scale-[1.02] hover:border-muis-gold hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muis-gold"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-muis-gold/20 text-muis-gold transition-colors group-hover:bg-muis-gold group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <h2 className="h3 mb-3 text-muis-navy">{opt.title}</h2>
                <p className="body-text text-muis-navy/80">{opt.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
