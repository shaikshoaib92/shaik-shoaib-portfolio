import { getAllPosts } from "@/lib/blog";
import BlogCard from "./BlogCard";
import Link from "next/link";

export default async function BlogPreview() {
  const posts = (await getAllPosts()).slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section id="blog" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-accent font-mono text-sm mb-3">Blog</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Latest Posts</h2>
        <p className="text-muted mb-12 max-w-2xl">
          Thoughts on development, technology, and what I&apos;m learning.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            View All Posts
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
