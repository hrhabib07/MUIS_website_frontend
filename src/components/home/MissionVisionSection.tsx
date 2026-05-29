"use client";

import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function MissionVisionSection() {
  return (
    <section
      id="mission-vision"
      className="geometric-pattern relative overflow-hidden py-20 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <SectionHeading title="Why We Exist" subtitle="Our North Star — guiding every program and partnership." />

        <div className="space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-muis-navy/10 bg-white/80 p-8 backdrop-blur-sm"
          >
            <h3 className="h3 mb-4 text-muis-gold">Mission</h3>
            <p className="body-text text-muis-navy">{siteConfig.mission}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-2xl border border-muis-navy/10 bg-white/80 p-8 backdrop-blur-sm"
          >
            <h3 className="h3 mb-4 text-muis-gold">Vision</h3>
            <p className="body-text text-muis-navy">{siteConfig.vision}</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-10 text-center"
        >
          <Button href={siteConfig.constitutionUrl} variant="outline">
            <FileText className="h-4 w-4" />
            Read Our Constitution
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
