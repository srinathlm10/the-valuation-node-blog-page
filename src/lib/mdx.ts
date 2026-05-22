import fs from "fs";
import path from "path";
import matter from "gray-matter";

// ── Types ──

export interface PostMeta {
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  slug: string;
}

export interface Post extends PostMeta {
  content: string;
}

// ── Paths ──

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

// ── Utilities ──

/**
 * Returns metadata for all posts, sorted newest-first.
 */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"));

  const posts: PostMeta[] = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "");
    const filePath = path.join(CONTENT_DIR, filename);
    const fileContents = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(fileContents);

    return {
      title: data.title ?? "Untitled",
      description: data.description ?? "",
      date: data.date ?? new Date().toISOString(),
      category: data.category ?? "Uncategorized",
      tags: data.tags ?? [],
      slug,
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/**
 * Returns full post data (including raw MDX content) for a given slug.
 */
export function getPostBySlug(slug: string): Post | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) return null;

  const fileContents = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContents);

  return {
    title: data.title ?? "Untitled",
    description: data.description ?? "",
    date: data.date ?? new Date().toISOString(),
    category: data.category ?? "Uncategorized",
    tags: data.tags ?? [],
    slug,
    content,
  };
}

/**
 * Returns all slugs for static generation.
 */
export function getAllSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}
