import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, langOf } from "@/components/desk/format";
import styles from "@/components/desk/sheets.module.css";
import { getAllPosts, getAllTags } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — Zeen Zheng",
  description: "Notes on binary analysis research and algorithm problems.",
};

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ tag?: string | string[] }> }) {
  const { tag } = await searchParams;
  const active = typeof tag === "string" ? tag : null;
  const posts = getAllPosts().filter((p) => !active || p.frontmatter.tags.includes(active));

  return (
    <div className={styles.table}>
      <div className={styles.heading}>
        <h1>Blog</h1>
        <nav aria-label="Filter posts by tag">
          <ul className={styles.tags}>
            <li><Link href="/blog" aria-current={active ? undefined : "true"}>All</Link></li>
            {getAllTags().map((t) => (
              <li key={t}>
                <Link href={`/blog?tag=${encodeURIComponent(t)}`} aria-current={t === active ? "true" : undefined}>{t}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={`${styles.sheet} ${styles.notebook}`}>
        {posts.length ? (
          <ul className={styles.posts}>
            {posts.map(({ slug, frontmatter: f, readingTime }) => (
              <li key={slug}>
                <h2><Link href={`/blog/${slug}`}>{f.title}</Link></h2>
                <p lang={langOf(f.excerpt)}>{f.excerpt}</p>
                <p className={styles.meta}>{formatDate(f.date)} · {readingTime}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No posts with the tag “{active}”. <Link href="/blog">See all posts</Link></p>
        )}
      </div>
    </div>
  );
}
