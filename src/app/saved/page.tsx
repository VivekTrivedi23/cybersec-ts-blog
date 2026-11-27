"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { getAllPosts, isBookmarked, toggleBookmark } from "@/lib/storage";

export default function SavedPostsPage() {
  const [savedPosts, setSavedPosts] = useState<BlogPost[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const bookmarked = getAllPosts().filter((post) => isBookmarked(post.slug));
      setSavedPosts(bookmarked);
      setLoaded(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const handleRemove = (slug: string) => {
    toggleBookmark(slug);
    setSavedPosts((prev) => prev.filter((post) => post.slug !== slug));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200/90 pb-5 dark:border-slate-800">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Local Reading List
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            Saved Writeups ({loaded ? savedPosts.length : "—"})
          </h1>
        </div>
        <Link
          href="/"
          className="font-mono text-xs text-zinc-500 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-white"
        >
          ← Back to Index
        </Link>
      </div>

      {!loaded ? (
        <div className="rounded-xl border border-zinc-200/90 bg-white p-12 text-center font-mono text-xs text-zinc-500 dark:border-slate-800 dark:bg-[#151821] dark:text-slate-400">
          SYNCING_READING_LIST...
        </div>
      ) : savedPosts.length === 0 ? (
        <div className="rounded-xl border border-zinc-200/90 bg-white p-12 text-center shadow-sm dark:border-slate-800 dark:bg-[#151821]">
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-slate-400">
            NO_BOOKMARKED_WRITEUPS
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600 dark:text-slate-300">
            Bookmark any security writeup while reading to keep it queued here for quick offline
            reference.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-md bg-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
          >
            Browse Research Index
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {savedPosts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 shadow-sm transition hover:border-amber-500/50 dark:border-slate-800 dark:bg-[#151821] dark:hover:border-amber-400/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="rounded bg-amber-500/10 px-2.5 py-0.5 font-semibold text-amber-700 dark:text-amber-400">
                    {post.category}
                  </span>
                  <span className="text-zinc-500 dark:text-slate-400">{post.readTime}</span>
                </div>

                <Link href={"/blog/" + post.slug} className="mt-3 block">
                  <h2 className="text-lg font-bold leading-snug text-zinc-950 transition-colors hover:text-amber-600 dark:text-white dark:hover:text-amber-400">
                    {post.title}
                  </h2>
                </Link>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-slate-400">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-200/80 pt-4 font-mono text-xs dark:border-slate-800">
                <Link
                  href={"/blog/" + post.slug}
                  className="font-bold text-amber-600 hover:underline dark:text-amber-400"
                >
                  Read Writeup →
                </Link>
                <button
                  type="button"
                  onClick={() => handleRemove(post.slug)}
                  className="text-zinc-500 transition hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}