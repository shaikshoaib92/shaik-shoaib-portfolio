import Link from "next/link";

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  readingTime: string;
}

export default function BlogCard({ post }: { post: BlogPostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-xl border border-border bg-card p-6 hover:border-accent/40 transition-all duration-300"
    >
      <div className="flex items-center gap-3 text-sm text-muted mb-3">
        <time>{post.date}</time>
        <span>&middot;</span>
        <span>{post.readingTime}</span>
      </div>

      <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
        {post.title}
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-4">
        {post.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs font-mono text-muted bg-background rounded border border-border"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
