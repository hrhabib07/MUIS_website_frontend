import Link from "next/link";
import { FileText, Calendar, User } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <SectionHeading title="Your Dashboard" subtitle="Manage your profile and applications." align="left" />

        <div className="grid gap-6 md:grid-cols-3">
          <DashboardCard
            icon={User}
            title="Profile"
            description="Update your personal information and preferences."
            href="/dashboard/profile"
          />
          <DashboardCard
            icon={FileText}
            title="Applications"
            description="View membership and volunteer application status."
            href="/get-involved"
          />
          <DashboardCard
            icon={Calendar}
            title="My Events"
            description="See events you've RSVP'd to."
            href="/events/upcoming"
          />
        </div>

        <div className="mt-10 rounded-2xl bg-muis-off-white p-6">
          <p className="body-text text-muis-navy/70">
            This dashboard is a preview. Connect authentication and a CMS backend for full functionality.
          </p>
          <Button href="/login" variant="outline" size="sm" className="mt-4">
            Login to Continue
          </Button>
        </div>
      </div>
    </div>
  );
}

function DashboardCard({
  icon: Icon,
  title,
  description,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-2xl border border-muis-navy/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muis-gold"
    >
      <Icon className="mb-4 h-8 w-8 text-muis-gold" />
      <h2 className="h3 mb-2 text-muis-navy">{title}</h2>
      <p className="body-text text-muis-navy/70">{description}</p>
    </Link>
  );
}
