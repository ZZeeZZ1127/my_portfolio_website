import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PostBody from "@/components/desk/PostBody";
import { formatDate } from "@/components/desk/format";
import prose from "@/components/desk/prose.module.css";
import styles from "@/components/desk/sheets.module.css";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.frontmatter.title} — Zeen Zheng`,
    description: post.frontmatter.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { title, date } = post.frontmatter;
  return (
    <div className={`${styles.table} ${styles.narrow}`}>
      <article className={styles.sheet}>
        <h1 className={prose.title}>{title}</h1>
        <p className={styles.meta} style={{ marginTop: 14 }}>{formatDate(date)} · {post.readingTime}</p>
        <PostBody source={post.content} />
        <p className={prose.back}><Link href="/blog">All posts</Link></p>
      </article>
    </div>
  );
}
