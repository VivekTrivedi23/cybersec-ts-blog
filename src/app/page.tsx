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

  const difficultyBadge = (level: BlogPost["difficulty"]) => {
    if (level === "Advanced") {
      return "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30";
    }
    if (level === "Intermediate") {
      return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30";
    }
    return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
  };

  return (
    <div>
      {featuredPost && !isFiltered && (
        <section className="relative mb-10 overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/90 p-6 text-white shadow-2xl sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/15 px-3 py-1 font-mono font-semibold text-cyan-300 ring-1 ring-cyan-400/40">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                FEATURED RESEARCH
              </span>
              <span className="rounded-md bg-white/10 px-2.5 py-1 font-medium text-slate-200">
                {featuredPost.category}
              </span>
              <span className="text-slate-400">{featuredPost.readTime}</span>
            </div>

            <span className="font-mono text-[11px] text-cyan-300/80">
              {posts.length} WRITEUPS INDEXED • PRESS CTRL+K
            </span>
          </div>

          <Link href={"/blog/" + featuredPost.slug} className="group mt-5 block">
            <h1 className="text-2xl font-extrabold tracking-tight text-white transition group-hover:text-cyan-300 sm:text-4xl">
              {featuredPost.title}
            </h1>
          </Link>

          <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {featuredPost.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {featuredPost.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-cyan-500/20 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-cyan-300"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="text-xs text-slate-400">
              By <span className="font-semibold text-white">{featuredPost.author}</span> •{" "}
              {featuredPost.date}
            </div>
            <Link
              href={"/blog/" + featuredPost.slug}
              className="inline-flex items-center rounded-xl bg-gradient-to-r from-cyan-400 to-teal-300 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              Read Full Writeup →
            </Link>
          </div>
        </section>
      )}

      {/* Multi-Criteria Filter & Search Bar */}
      <section className="glass-nav mb-8 space-y-4 rounded-2xl border border-slate-200/80 bg-white/85 p-4 shadow-sm dark:border-slate-800/90 dark:bg-slate-900/75">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={[
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
                  selectedCategory === category
                    ? "bg-cyan-600 text-white shadow-sm shadow-cyan-500/30 dark:bg-cyan-500 dark:text-slate-950"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800/90 dark:text-slate-300 dark:hover:bg-slate-700",
                ].join(" ")}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search title, tag (#PQC, #DFIR)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 lg:w-64 dark:border-slate-700 dark:bg-slate-950/90 dark:text-white"
            />
            {isFiltered && (
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedDifficulty("All");
                  setSearchQuery("");
                }}
                className="shrink-0 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-slate-400">LEVEL:</span>
            {difficultyLevels.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedDifficulty(lvl)}
                className={[
                  "rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition",
                  selectedDifficulty === lvl
                    ? "bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-950"
                    : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800",
                ].join(" ")}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-slate-400">SORT:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "latest" | "popular")}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium text-slate-700 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
            >
              <option value="latest">Latest Published</option>
              <option value="popular">Most Upvoted</option>
            </select>
          </div>
        </div>
      </section>

      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <p className="font-semibold text-slate-700 dark:text-slate-200">
            No matching security articles found.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Reset your filters or publish a new research note.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredPosts.map((post) => {
            const saved = bookmarks.includes(post.slug);
            return (
              <article
                key={post.slug}
                className="cyber-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm hover:border-cyan-500/50 dark:border-slate-800/90 dark:bg-slate-900/80"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-cyan-500/15 px-2.5 py-1 font-semibold text-cyan-700 dark:text-cyan-300">
                        {post.category}
                      </span>
                      <span
                        className={[
                          "rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium",
                          difficultyBadge(post.difficulty),
                        ].join(" ")}
                      >
                        {post.difficulty}
                      </span>
                    </div>

                    <button
                      onClick={() => handleBookmark(post.slug)}
                      className={[
                        "rounded-lg px-2.5 py-1 text-xs font-medium transition",
                        saved
                          ? "bg-amber-500/15 text-amber-600 ring-1 ring-amber-500/30 dark:text-amber-300"
                          : "text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200",
                      ].join(" ")}
                    >
                      {saved ? "★ Saved" : "☆ Save"}
                    </button>
                  </div>

                  <Link href={"/blog/" + post.slug} className="mt-4 block">
                    <h2 className="text-xl font-bold leading-snug text-slate-900 transition group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-400">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-slate-800/90 dark:text-slate-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                  <div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {post.author}
                    </span>{" "}
                    • {post.readTime}
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono">▲ {getPostLikes(post.slug)}</span>
                    {post.isCustom && (
                      <button
                        onClick={() => handleDelete(post.slug)}
                        className="font-medium text-rose-500 hover:underline"
                      >
                        Delete
                      </button>
                    )}
                    <Link
                      href={"/blog/" + post.slug}
                      className="font-bold text-cyan-600 transition group-hover:translate-x-0.5 dark:text-cyan-400"
                    >
                      Read →
                    </Link>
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