"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      aria-label="Welcome hero"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(27, 30, 59, 0.7), rgba(35, 32, 79, 0.85)), url('/images/hero-bg.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-[var(--muis-gold-bg-trans)]" aria-hidden />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-semibold uppercase tracking-widest text-muis-gold"
        >
          Welcome to the MUIS Family
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="h1 mb-6 text-white"
        >
          {siteConfig.heroHeadline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="body-text mb-10 text-white/90"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="/get-involved/member" variant="secondary" size="lg" className="group">
            Join Us Today
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            href="/#events"
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-muis-navy"
          >
            See Upcoming Events
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
