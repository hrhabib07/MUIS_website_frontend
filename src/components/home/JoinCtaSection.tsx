"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function JoinCtaSection() {
  return (
    <section
      id="join"
      className="relative overflow-hidden py-24 lg:py-32"
      aria-label="Join the movement"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(35, 32, 79, 0.92), rgba(27, 30, 59, 0.88)), url('/images/campus.jpg')",
        }}
      />
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="h2 mb-6 text-white"
        >
          Ready to Belong?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="body-text mb-10 text-white/80"
        >
          {siteConfig.welcomeNote}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="/get-involved/member" variant="secondary" size="lg" className="group">
            Become a General Member
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            href="/get-involved/volunteer"
            variant="outline"
            size="lg"
            className="group border-white text-white hover:bg-white hover:text-muis-navy"
          >
            Volunteer With Us
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
