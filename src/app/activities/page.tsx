import { SectionHeading } from "@/components/ui/SectionHeading";
import { activities } from "@/data/activities";
import { SuggestActivityForm } from "@/components/forms/SuggestActivityForm";

export const metadata = {
  title: "Our Activities",
};

export default function ActivitiesPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Our Activities"
          subtitle="Explore the programs that make MUIS the spiritual and social home for Muslim students."
          align="left"
        />

        <div className="space-y-16">
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <article
                key={activity.id}
                id={activity.id}
                className="scroll-mt-28 rounded-2xl border border-muis-navy/10 bg-white p-8 shadow-sm lg:p-10"
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-muis-gold/20 text-muis-gold">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h2 className="h2 text-muis-navy">{activity.title}</h2>
                </div>
                <p className="body-text mb-8 text-muis-navy/80">{activity.fullDescription}</p>

                {activity.testimonials.length > 0 && (
                  <div className="rounded-xl bg-muis-off-white p-6">
                    <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muis-gold">
                      What Members Say
                    </h3>
                    {activity.testimonials.map((t) => (
                      <blockquote key={t.name} className="border-l-4 border-muis-gold pl-4">
                        <p className="body-text italic text-muis-navy/80">&ldquo;{t.quote}&rdquo;</p>
                        <footer className="caption mt-2 text-muis-navy/60">— {t.name}</footer>
                      </blockquote>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-20 rounded-2xl bg-muis-off-white p-8 lg:p-10">
          <h2 className="h3 mb-4 text-muis-navy">Suggest a New Activity</h2>
          <p className="body-text mb-6 text-muis-navy/80">
            Have an idea for a new program? MUIS members can submit suggestions below.
          </p>
          <SuggestActivityForm />
        </div>
      </div>
    </div>
  );
}
