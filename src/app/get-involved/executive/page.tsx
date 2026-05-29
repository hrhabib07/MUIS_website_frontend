import Link from "next/link";
import { executiveCommittee } from "@/data/leadership";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Executive Team" };

export default function ExecutiveTeamPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Executive Team"
          subtitle="Meet the students leading MUIS with passion and ihsan."
          align="left"
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {executiveCommittee.map((leader) => (
            <article
              key={leader.id}
              className="rounded-2xl border border-muis-navy/10 bg-white p-6 text-center shadow-sm"
            >
              <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-muis-gold/20 text-2xl font-bold text-muis-navy">
                {leader.name.charAt(0)}
              </div>
              <h2 className="text-lg font-semibold text-muis-navy">{leader.name}</h2>
              <p className="caption text-muis-gold">{leader.role}</p>
              <p className="body-text mt-3 text-muis-navy/70">{leader.bio}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-muis-off-white p-8 text-center">
          <h2 className="h3 mb-4 text-muis-navy">Interested in Leadership?</h2>
          <p className="body-text mb-6 text-muis-navy/80">
            Executive elections are held annually. Contact us to learn about upcoming opportunities.
          </p>
          <Button href="/contact" variant="primary">
            Contact Us
          </Button>
        </div>

        <p className="mt-8 text-center">
          <Link href="/#leadership" className="text-muis-gold hover:underline">
            View leadership on homepage →
          </Link>
        </p>
      </div>
    </div>
  );
}
