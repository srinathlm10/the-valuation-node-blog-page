import Link from "next/link";
import { Calendar, ArrowUpRight } from "lucide-react";
import type { PostMeta } from "@/lib/mdx";

interface ArticleCardProps {
  post: PostMeta;
}

export default function ArticleCard({ post }: ArticleCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Link
      href={`/articles/${post.slug}`}
      className="group block rounded-xl border border-[var(--color-border)] bg-white p-6 transition-all duration-300 hover:shadow-lg hover:shadow-black/5 hover:-translate-y-0.5 hover:border-[var(--color-accent)]/30"
      id={`article-card-${post.slug}`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="inline-block rounded-md bg-[var(--color-accent-light)] px-2.5 py-1 text-xs font-semibold text-[var(--color-accent)]">
          {post.category}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
          <Calendar size={12} />
          {formattedDate}
        </span>
      </div>

      <h3 className="text-base font-bold text-[var(--color-foreground)] leading-snug mb-2 group-hover:text-[var(--color-accent)] transition-colors duration-200">
        {post.title}
        <ArrowUpRight
          size={14}
          className="inline ml-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200"
        />
      </h3>

      <p className="text-sm text-[var(--color-muted)] leading-relaxed line-clamp-3">
        {post.description}
      </p>

      {post.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-block rounded bg-[var(--color-surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--color-muted)] border border-[var(--color-border)]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
