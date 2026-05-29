"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { sponsors, type Sponsor } from "@/data/sponsors";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

function SponsorLogo({
  sponsor,
  onClick,
}: {
  sponsor: Sponsor;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex h-24 w-40 shrink-0 items-center justify-center rounded-xl border border-muis-navy/10 bg-white px-4 transition-all duration-300 hover:scale-[1.03] hover:border-muis-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muis-gold"
      aria-label={`Sponsor: ${sponsor.name}`}
    >
      <span className="text-center text-sm font-semibold text-muis-navy/70">
        {sponsor.name}
      </span>
    </button>
  );
}

export function SponsorsSection() {
  const [selected, setSelected] = useState<Sponsor | null>(null);
  const duplicated = [...sponsors, ...sponsors];

  return (
    <section
      id="sponsors"
      className="bg-[#f9f9f9] py-20 lg:py-28"
      aria-label="Our sponsors"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Our Proud Sponsors"
          subtitle="Grateful for the support that helps us serve, educate, and unite."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden motion-reduce:hidden"
        >
          <div className="flex overflow-hidden py-4">
            <div className="marquee-track flex gap-8">
              {duplicated.map((sponsor, i) => (
                <SponsorLogo
                  key={`${sponsor.id}-${i}`}
                  sponsor={sponsor}
                  onClick={() => setSelected(sponsor)}
                />
              ))}
            </div>
          </div>
        </motion.div>

        <div className="hidden grid-cols-2 gap-6 sm:grid-cols-3 motion-reduce:grid">
          {sponsors.map((sponsor) => (
            <SponsorLogo
              key={sponsor.id}
              sponsor={sponsor}
              onClick={() => setSelected(sponsor)}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button href="/partners" variant="outline" size="sm">
            View All Partners
          </Button>
        </div>
      </div>

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ""}
      >
        {selected && (
          <div>
            <p className="caption mb-2 capitalize text-muis-gold">{selected.tier} Partner</p>
            <p className="body-text mb-6 text-muis-navy/80">{selected.description}</p>
            {selected.website && (
              <Button
                href={selected.website}
                variant="secondary"
                size="sm"
                className="w-full"
              >
                Visit Website
              </Button>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
