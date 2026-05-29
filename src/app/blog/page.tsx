import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = { title: "Blog" };

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading title="Blog" subtitle="Voices of the MUIS community." align="left" />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="overflow-hidden rounded-2xl border border-muis-navy/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="aspect-video bg-gradient-to-br from-muis-navy/30 to-muis-gold/30" />
              <div className="p-6">
                <time className="caption text-muis-navy/60" dateTime={post.publishDate}>
                  {formatDate(post.publishDate)}
                </time>
                <h2 className="h3 mt-2 mb-3 text-muis-navy">
                  <Link href={`/blog/${post.slug}`} className="hover:text-muis-gold">
                    {post.title}
                  </Link>
                </h2>
                <p className="body-text text-muis-navy/80">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
