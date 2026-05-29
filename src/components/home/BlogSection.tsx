"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { blogPosts } from "@/data/blog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function BlogSection() {
  const latest = blogPosts.slice(0, 2);

  return (
    <section id="blog" className="bg-muis-off-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Insights from Our Community"
          subtitle="Thoughts, reflections, and stories from MUIS members."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {latest.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="aspect-video bg-gradient-to-br from-muis-navy to-muis-gold/40" />
              <div className="p-6">
                <time className="caption text-muis-navy/60" dateTime={post.publishDate}>
                  {formatDate(post.publishDate)}
                </time>
                <h3 className="h3 mt-2 mb-3 text-muis-navy group-hover:text-muis-gold transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="body-text mb-4 text-muis-navy/80">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="read-more-link relative inline-block text-sm font-semibold text-muis-navy"
                >
                  Read More
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/blog" variant="primary">
            Explore All Articles
          </Button>
        </div>
      </div>
    </section>
  );
}
