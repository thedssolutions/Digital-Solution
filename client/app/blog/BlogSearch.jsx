"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

function formatDate(value) {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
}

export default function BlogSearch({ posts, featuredPostId }) {
  const [query, setQuery] = useState("");
  const filteredPosts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const archivePosts = searchTerm
      ? posts
      : posts.filter((post) => post.id !== featuredPostId);
    if (!searchTerm) return archivePosts;

    return archivePosts.filter((post) => {
      const searchableContent = [
        post.id,
        post.data.title,
        post.data.description,
        post.data.tag,
        post.data.author,
        ...(post.data.categories ?? []),
        ...(post.data.tags ?? []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(searchTerm);
    });
  }, [featuredPostId, posts, query]);

  return (
    <>
      <label className="sr-only" htmlFor="blog-search">
        Search articles
      </label>
      <div className="border-border bg-light/60 mb-6 flex items-center gap-3 rounded-2xl border px-4 py-3">
        <svg
          className="text-text-light size-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          className="text-text-dark placeholder:text-text-light min-w-0 flex-1 border-0 bg-transparent p-0 outline-none focus:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          id="blog-search"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search articles, topics, or keywords..."
          type="search"
          value={query}
        />
        {query && (
          <button
            className="shrink-0 rounded-sm text-sm font-semibold text-text-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:text-primary"
            aria-label="Clear search"
            onClick={() => setQuery("")}
            type="button"
          >
            Clear
          </button>
        )}
      </div>
      <p className="text-text-light mb-5 text-sm" aria-live="polite">
        {filteredPosts.length}{" "}
        {filteredPosts.length === 1 ? "article" : "articles"}
      </p>
      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredPosts.map((post) => (
            <article
              className="border-border bg-light/60 overflow-hidden rounded-2xl border transition hover:-translate-y-1 hover:shadow-lg"
              key={post.id}
            >
              <Link
                className="block overflow-hidden"
                href={`/blog/${post.id}`}
                aria-label={`Read ${post.data.title}`}
              >
                <img
                  className="aspect-video w-full object-cover transition duration-300 hover:scale-105"
                  src={post.data.image ?? "/images/blog/post-1.png"}
                  alt=""
                />
              </Link>
              <div className="p-6">
                <p className="mb-3 text-xs font-bold tracking-wide text-text-dark uppercase dark:text-primary">
                  {post.data.tag ?? post.data.categories?.[0] ?? "Insights"}
                </p>
                <p className="text-text-light mb-3 text-sm">
                  {formatDate(post.data.date)}
                  {post.data.read_time && ` · ${post.data.read_time}`}
                </p>
                <h3 className="text-h5 mb-3">
                  <Link href={`/blog/${post.id}`}>{post.data.title}</Link>
                </h3>
                <p className="mb-5">{post.data.description}</p>
                <Link
                  className="text-sm font-bold text-text-dark hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:text-primary"
                  href={`/blog/${post.id}`}
                >
                  Read article <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="border-border bg-light/60 rounded-2xl border p-8 text-center">
          No articles match that search. Try another topic or keyword.
        </p>
      )}
    </>
  );
}
