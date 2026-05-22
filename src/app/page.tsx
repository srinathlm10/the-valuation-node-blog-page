import HeroSection from "@/components/HeroSection";
import PortfolioGrid from "@/components/PortfolioGrid";
import ArticleCard from "@/components/ArticleCard";
import { getAllPosts } from "@/lib/mdx";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const posts = getAllPosts();
  const featuredPost = posts[0];
  const recentPosts = posts.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Featured Research */}
      {featuredPost && (
        <section className="py-16 border-t border-[var(--color-border)]">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-3">
                Featured Research
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Latest Analysis
              </h2>
            </div>

            <Link
              href={`/articles/${featuredPost.slug}`}
              className="group block rounded-xl border border-[var(--color-border)] bg-white p-8 md:p-10 transition-all duration-300 hover:shadow-lg hover:shadow-black/5 hover:border-[var(--color-accent)]/30"
              id="featured-article"
            >
              <span className="inline-block rounded-md bg-[var(--color-accent-light)] px-3 py-1 text-xs font-semibold text-[var(--color-accent)] mb-4">
                {featuredPost.category}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-[var(--color-foreground)] group-hover:text-[var(--color-accent)] transition-colors duration-200 mb-3">
                {featuredPost.title}
              </h3>
              <p className="text-[var(--color-muted)] leading-relaxed max-w-2xl mb-4">
                {featuredPost.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)]">
                Read Analysis
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* Portfolio Grid */}
      <div className="border-t border-[var(--color-border)]">
        <PortfolioGrid />
      </div>

      {/* Recent Articles */}
      {recentPosts.length > 0 && (
        <section className="py-16 border-t border-[var(--color-border)]">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-3">
                  Recent Articles
                </p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                  Research & Insights
                </h2>
              </div>
              <Link
                href="/articles"
                className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] hover:underline"
              >
                View All <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recentPosts.map((post) => (
                <ArticleCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About */}
      <section className="py-20 border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-3">
              About
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">
              The Valuation Node
            </h2>
            <p className="text-[var(--color-muted)] leading-relaxed mb-4">
              A research platform dedicated to rigorous quantitative analysis at the 
              convergence of traditional financial engineering, ESG and sustainability 
              frameworks, and emerging technology infrastructure.
            </p>
            <p className="text-[var(--color-muted)] leading-relaxed">
              Every article is built on first-principles thinking — with interactive 
              models, clean data visualization, and actionable frameworks that bridge 
              the gap between academic theory and practical portfolio management.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
