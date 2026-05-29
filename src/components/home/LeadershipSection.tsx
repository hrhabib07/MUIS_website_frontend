"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { executiveCommittee, advisoryPanel, type Leader } from "@/data/leadership";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Modal } from "@/components/ui/Modal";

function LeaderSlider({
  title,
  leaders,
  interval = 8000,
}: {
  title: string;
  leaders: Leader[];
  interval?: number;
}) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<Leader | null>(null);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % leaders.length);
  }, [leaders.length]);

  useEffect(() => {
    if (leaders.length <= 1) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [next, interval, leaders.length]);

  const leader = leaders[current];

  return (
    <div>
      <h3 className="h3 mb-6 text-center text-muis-navy">{title}</h3>
      <motion.button
        key={leader.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        onClick={() => setSelected(leader)}
        className="mx-auto block w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-sm transition-all hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muis-gold"
        aria-label={`View profile of ${leader.name}`}
      >
        <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-muis-gold/30 to-muis-navy/20 text-3xl font-bold text-muis-navy">
          {leader.name.charAt(0)}
        </div>
        <h4 className="text-lg font-semibold text-muis-navy">{leader.name}</h4>
        <p className="caption text-muis-gold">{leader.role}</p>
        <p className="body-text mt-3 italic text-muis-navy/70">&ldquo;{leader.quote}&rdquo;</p>
      </motion.button>

      <div className="mt-4 flex justify-center gap-2">
        {leaders.map((l, i) => (
          <button
            key={l.id}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "w-8 bg-muis-gold" : "w-2 bg-muis-navy/20"
            }`}
            aria-label={`Show ${l.name}`}
          />
        ))}
      </div>

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ""}
      >
        {selected && (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-muis-gold/20 text-2xl font-bold text-muis-navy">
              {selected.name.charAt(0)}
            </div>
            <p className="caption mb-4 text-muis-gold">{selected.role}</p>
            <p className="body-text mb-4 italic text-muis-navy/70">&ldquo;{selected.quote}&rdquo;</p>
            <p className="body-text text-left text-muis-navy/80">{selected.bio}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function LeadershipSection() {
  return (
    <section id="leadership" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Guided by Passionate Leaders"
          subtitle="Meet the executive committee and advisory panel behind MUIS."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <LeaderSlider title="Executive Committee" leaders={executiveCommittee} />
          <LeaderSlider title="Advisory Panel" leaders={advisoryPanel} />
        </div>
      </div>
    </section>
  );
}
