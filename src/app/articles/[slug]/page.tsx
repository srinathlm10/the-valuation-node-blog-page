import { notFound } from "next/navigation";
import { getPostBySlug, getAllSlugs } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Calendar, Tag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import DiscountedCashFlowSlider from "@/components/DiscountedCashFlowSlider";

// Map of custom components available inside MDX
const mdxComponents = {
  DiscountedCashFlowSlider,
};

// Generate static paths for all posts
export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Dynamic metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        {/* Back link */}
        <Link
          href="/articles"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors mb-10"
          id="back-to-articles"
        >
          <ArrowLeft size={14} />
          Back to Articles
        </Link>

        {/* Article Header */}
        <header className="mb-12">
          <span className="inline-block rounded-md bg-[var(--color-accent-light)] px-3 py-1 text-xs font-semibold text-[var(--color-accent)] mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-[1.15] mb-4">
            {post.title}
          </h1>
          <p className="text-lg text-[var(--color-muted)] leading-relaxed mb-6">
            {post.description}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--color-muted)]">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {formattedDate}
            </span>
            {post.tags.length > 0 && (
              <span className="flex items-center gap-1.5">
                <Tag size={14} />
                {post.tags.join(", ")}
              </span>
            )}
          </div>
          <hr className="mt-8 border-[var(--color-border)]" />
        </header>

        {/* MDX Content */}
        <div className="prose">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>
      </div>
    </article>
  );
}
