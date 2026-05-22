import { getAllPosts } from "@/lib/mdx";
import ArticleCard from "@/components/ArticleCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles",
  description: "Research articles on financial modeling, ESG frameworks, and fintech infrastructure.",
};

export default function ArticlesPage() {
  const posts = getAllPosts();

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-3">
            All Articles
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Research & Analysis
          </h1>
          <p className="mt-3 max-w-xl text-[var(--color-muted)]">
            Deep dives into valuation, sustainability, and technology — each
            with interactive models and data-driven insights.
          </p>
        </div>

        {/* Articles Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-[var(--color-muted)]">
              No articles published yet. Check back soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
