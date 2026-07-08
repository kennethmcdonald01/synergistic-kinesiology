import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Blog | Synergistic Kinesiology",
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl text-forest-900">Blog</h1>
      <p className="mt-4 text-forest-800">
        Notes on kinesiology, hyperbaric oxygen therapy, and wellbeing.
      </p>

      <div className="mt-10 space-y-8">
        {posts.map((post) => (
          <article key={post.slug} className="border-b border-forest-100 pb-8">
            <Link href={`/blog/${post.slug}`}>
              <h2 className="font-display text-2xl text-forest-900 hover:text-ochre-500">
                {post.title}
              </h2>
            </Link>
            <p className="mt-1 text-xs uppercase tracking-wide text-sage-400">
              {new Date(post.date).toLocaleDateString("en-AU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <p className="mt-3 text-sm text-forest-800">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="mt-2 inline-block text-sm font-medium text-forest-600 hover:text-ochre-500">
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
