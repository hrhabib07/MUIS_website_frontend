import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { BlogInteractions } from "@/components/blog/BlogInteractions";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return { title: post?.title ?? "Article" };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="pt-24 pb-20">
      <article className="mx-auto max-w-3xl px-4 lg:px-8">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muis-navy/70 hover:text-muis-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        <div className="mb-8 aspect-video rounded-2xl bg-gradient-to-br from-muis-navy/40 to-muis-gold/40" />

        <header className="mb-8">
          <time className="caption text-muis-navy/60" dateTime={post.publishDate}>
            {formatDate(post.publishDate)}
          </time>
          <h1 className="h1 mt-2 mb-4 text-muis-navy">{post.title}</h1>
          <p className="body-text text-muis-navy/70">
            By {post.author}, {post.authorRole}
          </p>
        </header>

        <div className="body-text space-y-4 whitespace-pre-line text-muis-navy/80">
          {post.content.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <BlogInteractions initialLikes={post.likes} slug={post.slug} />

        {related.length > 0 && (
          <aside className="mt-16 border-t border-muis-navy/10 pt-12">
            <h2 className="h3 mb-6 text-muis-navy">Related Articles</h2>
            <ul className="space-y-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/blog/${r.slug}`}
                    className="text-muis-navy hover:text-muis-gold font-medium"
                  >
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </article>
    </div>
  );
}
