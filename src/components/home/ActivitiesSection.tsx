"use client";

import { motion } from "framer-motion";
import { activities } from "@/data/activities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ActivitiesSection() {
  return (
    <section id="our-activities" className="bg-muis-off-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="What We Do"
          subtitle="The Heartbeat of MUIS — community programs that nurture faith, knowledge, and service."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <motion.article
                key={activity.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:scale-[1.03] hover:bg-muis-gold-soft hover:shadow-lg focus-within:ring-2 focus-within:ring-muis-gold"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-muis-gold/20 text-muis-gold">
                  <Icon className="h-7 w-7" aria-hidden />
                </div>
                <h3 className="h3 mb-3 text-muis-navy">{activity.title}</h3>
                <p className="body-text mb-6 flex-1 text-muis-navy/80">
                  {activity.shortDescription}
                </p>
                <Button
                  href={`/activities#${activity.id}`}
                  variant="ghost"
                  size="sm"
                  className="self-start px-0"
                >
                  Learn More
                </Button>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Button href="/activities" variant="primary">
            Explore All Activities
          </Button>
        </div>
      </div>
    </section>
  );
}
