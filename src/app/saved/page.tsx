"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { getAllPosts, getBookmarkedSlugs, toggleBookmark } from "@/lib/storage";

export default function SavedPostsPage() {
  const [savedPosts, setSavedPosts] = useState<BlogPost[]>([]);

  const loadSaved = () => {
    const slugs = getBookmarkedSlugs();
    const all = getAllPosts();
    setSavedPosts(all.filter((p) => slugs.includes(p.slug)));
  };

  useEffect(() => {
    loadSaved();
  }, []);

  const handleRemove = (slug: string) => {
    toggleBookmark(slug);
    loadSaved();
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Saved Reading List</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Articles bookmarked for quick reference.
        </p>
      </div>

      {savedPosts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <p className="font-semibold text-slate-700 dark:text-slate-200">No bookmarked posts yet.</p>
          <p className="mt-1 text-sm text-slate-500">
            Click &ldquo;☆ Save&rdquo; on any article card to add it here.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-lg bg-cyan-500 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-400"
          >
            Browse Articles →
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {savedPosts.map((post) => (
            <div
              key={post.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
            >
              <div>
                <span className="rounded-md bg-cyan-500/15 px-2.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                  {post.category}
                </span>
                <Link href={"/blog/" + post.slug} className="mt-3 block">
                  <h2 className="text-lg font-bold text-slate-900 hover:text-cyan-500 dark:text-white">
                    {post.title}
                  </h2>
                </Link>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                <button
                  onClick={() => handleRemove(post.slug)}
                  className="font-medium text-rose-500 hover:underline"
                >
                  Remove
                </button>
                <Link
                  href={"/blog/" + post.slug}
                  className="font-bold text-cyan-600 dark:text-cyan-400"
                >
                  Open Article →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
