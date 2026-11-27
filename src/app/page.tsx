"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { defaultPosts } from "@/data/posts";
import {
  getAllPosts,
  deleteCustomPost,
  getBookmarkedSlugs,
  toggleBookmark,
  getPostLikes,
} from "@/lib/storage";

export default function HomePage() {
  const [posts, setPosts] = useState<BlogPost[]>(defaultPosts);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<"All" | BlogPost["difficulty"]>("All");
  const [sortBy, setSortBy] = useState<"latest" | "popular">("latest");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    setPosts(getAllPosts());
    setBookmarks(getBookmarkedSlugs());
  }, []);

  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const difficultyLevels: Array<"All" | BlogPost["difficulty"]> = [
    "All",
    "Beginner",
    "Intermediate",
    "Advanced",
  ];
  const featuredPost = posts.find((p) => p.featured) || posts[0];

  const filteredPosts = posts
    .filter((post) => {
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      const matchesDifficulty =
        selectedDifficulty === "All" || post.difficulty === selectedDifficulty;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesDifficulty && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "popular") {
        return getPostLikes(b.slug) - getPostLikes(a.slug);
      }
      return 0;
    });

  const handleBookmark = (slug: string) => {
    toggleBookmark(slug);
    setBookmarks(getBookmarkedSlugs());
  };

  const handleDelete = (slug: string) => {
    deleteCustomPost(slug);
    setPosts(getAllPosts());
  };

  const isFiltered =
    selectedCategory !== "All" || selectedDifficulty !== "All" || searchQuery !== "";

  const difficultyText = (level: BlogPost["difficulty"]) => {
    if (level === "Advanced") {
      return "text-rose-600 dark:text-rose-400";
    }
    if (level === "Intermediate") {
      return "text-amber-600 dark:text-amber-400";
    }
    return "text-emerald-600 dark:text-emerald-400";
  };

  return (
    <div className="space-y-10">
      {/* Lead Research Note (Sharp editorial framing, zero glow/gradients) */}
      {featuredPost && !isFiltered && (
        <section className="border-b border-zinc-200 pb-10 dark:border-zinc-800">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Lead Note
              </span>
              <span>/</span>
              <span>{featuredPost.category}</span>
              <span>/</span>
              <span>{featuredPost.readTime}</span>
            </div>
            <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
              {posts.length} indexed writeups
            </span>
          </div>

          <Link href={"/blog/" + featuredPost.slug} className="group mt-4 block">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-amber-600 sm:text-4xl dark:text-zinc-50 dark:group-hover:text-amber-400">
              {featuredPost.title}
            </h1>
          </Link>

          <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {featuredPost.excerpt}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {featuredPost.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs text-zinc-500 dark:text-zinc-400"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {featuredPost.author} · {featuredPost.date}
            </div>
            <Link
              href={"/blog/" + featuredPost.slug}
              className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
            >
              Read writeup <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      )}

      {/* Compact Editorial Filter & Search Bar */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={[
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                    active
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                      : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200",
                  ].join(" ")}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Filter by keyword or #tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:outline-none sm:w-60 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-100 dark:focus:border-zinc-500"
            />
            {isFiltered && (
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedDifficulty("All");
                  setSearchQuery("");
                }}
                className="shrink-0 rounded-md border border-zinc-300 px-2.5 py-1.5 font-mono text-xs text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-zinc-200 py-2.5 text-xs dark:border-zinc-800/90">
          <div className="flex flex-wrap items-center gap-1">
            <span className="mr-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Depth:
            </span>
            {difficultyLevels.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedDifficulty(lvl)}
                className={[
                  "rounded px-2 py-0.5 font-mono text-[11px] transition-colors",
                  selectedDifficulty === lvl
                    ? "bg-zinc-200 font-semibold text-zinc-950 dark:bg-zinc-800 dark:text-zinc-100"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200",
                ].join(" ")}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "latest" | "popular")}
              className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-700 focus:border-zinc-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <option value="latest">Latest</option>
              <option value="popular">Top Upvoted</option>
            </select>
          </div>
        </div>
      </section>

      {/* Scannable Single-Column Research Archive */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-md border border-dashed border-zinc-300 py-14 text-center dark:border-zinc-800">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            No matching writeups found.
          </p>
          <p className="mt-1 font-mono text-xs text-zinc-500">
            Clear active filters or publish a new entry.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-zinc-200 border-b border-zinc-200 dark:divide-zinc-800/90 dark:border-zinc-800/90">
          {filteredPosts.map((post) => {
            const saved = bookmarks.includes(post.slug);
            return (
              <article
                key={post.slug}
                className="group py-7 first:pt-2 transition-colors"
              >
                <div className="grid gap-3 md:grid-cols-[175px_1fr] md:gap-6">
                  {/* Left Metadata Column */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-zinc-500 md:flex-col md:items-start md:justify-start md:pt-1 dark:text-zinc-400">
                    <time className="text-zinc-600 dark:text-zinc-300">{post.date}</time>
                    <span className="md:hidden">·</span>
                    <span>{post.category}</span>
                    <span className="md:hidden">·</span>
                    <span className={difficultyText(post.difficulty)}>
                      {post.difficulty}
                    </span>
                    <span className="hidden text-[11px] text-zinc-400 md:inline dark:text-zinc-500">
                      {post.readTime}
                    </span>
                  </div>

                  {/* Right Content Column */}
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <Link href={"/blog/" + post.slug} className="block">
                        <h2 className="text-lg font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-amber-600 sm:text-xl dark:text-zinc-100 dark:group-hover:text-amber-400">
                          {post.title}
                        </h2>
                      </Link>

                      <button
                        onClick={() => handleBookmark(post.slug)}
                        aria-label={saved ? "Remove bookmark" : "Save article"}
                        className={[
                          "shrink-0 rounded border px-2 py-0.5 font-mono text-[11px] transition-colors",
                          saved
                            ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                            : "border-zinc-200 text-zinc-500 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-200",
                        ].join(" ")}
                      >
                        {saved ? "Saved" : "Save"}
                      </button>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {post.excerpt}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] text-zinc-500 dark:text-zinc-500"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        <span>{post.author}</span>
                        <span>·</span>
                        <span>▲ {getPostLikes(post.slug)}</span>
                        {post.isCustom && (
                          <>
                            <span>·</span>
                            <button
                              onClick={() => handleDelete(post.slug)}
                              className="text-rose-600 hover:underline dark:text-rose-400"
                            >
                              Delete
                            </button>
                          </>
                        )}
                        <Link
                          href={"/blog/" + post.slug}
                          className="font-semibold text-zinc-900 transition-transform group-hover:translate-x-0.5 dark:text-zinc-200"
                        >
                          Read →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}