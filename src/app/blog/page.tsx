import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import BlogCard from "@/components/BlogCard";

export const metadata: Metadata = {
  title: "Blog | Shaik Shoaib",
  description: "Thoughts on development, technology, and what I'm learning.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-accent font-mono text-sm mb-3">Blog</p>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">All Posts</h1>
        <p className="text-muted mb-12 max-w-2xl">
          Thoughts on development, technology, and what I&apos;m learning.
        </p>

        {posts.length === 0 ? (
          <p className="text-muted">No posts yet. Check back soon!</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
