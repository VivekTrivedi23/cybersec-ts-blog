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
      return "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400";
    }
    if (level === "Intermediate") {
      return "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300";
    }
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400";
  };

  return (
    <div className="space-y-8">
      {/* Full-Width 12-Column Split Lead Section */}
      {featuredPost && !isFiltered && (
        <section className="grid grid-cols-1 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-[#151821] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] lg:grid-cols-12">
          {/* Left 8 Columns: Featured Research */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-zinc-500 dark:text-slate-400">
                <span className="rounded bg-amber-500/10 px-2 py-0.5 font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Featured Writeup
                </span>
                <span>/</span>
                <span className="text-zinc-700 dark:text-slate-300">{featuredPost.category}</span>
                <span>/</span>
                <span>{featuredPost.readTime}</span>
              </div>

              <Link href={"/blog/" + featuredPost.slug} className="group mt-4 block">
                <h1 className="text-2xl font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-amber-600 sm:text-3xl lg:text-4xl dark:text-white dark:group-hover:text-amber-400">
                  {featuredPost.title}
                </h1>
              </Link>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-slate-300/90">
                {featuredPost.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {featuredPost.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs text-zinc-600 dark:border-slate-700/80 dark:bg-[#1C202B] dark:text-slate-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/80 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-zinc-500 dark:text-slate-400">
                By <span className="font-semibold text-zinc-900 dark:text-white">{featuredPost.author}</span> ·{" "}
                {featuredPost.date}
              </div>
              <Link
                href={"/blog/" + featuredPost.slug}
                className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
              >
                Read Full Writeup <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Right 4 Columns: Elevated Telemetry Sidebar */}
          <aside className="flex flex-col justify-between border-t border-zinc-200/80 bg-zinc-50/90 p-6 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0 dark:border-slate-800 dark:bg-[#11131A]">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-3 font-mono text-xs dark:border-slate-800">
                <span className="uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  Vault Index
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  ONLINE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-lg border border-zinc-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#161923]">
                  <div className="font-mono text-2xl font-bold text-zinc-950 dark:text-white">
                    {posts.length}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-slate-400">
                    Indexed Papers
                  </div>
                </div>
                <div className="rounded-lg border border-zinc-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#161923]">
                  <div className="font-mono text-2xl font-bold text-zinc-950 dark:text-white">
                    {categories.length - 1}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-slate-400">
                    Domains
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {categories.slice(1).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className="rounded border border-zinc-200 bg-white px-2 py-1 font-mono text-[11px] text-zinc-600 transition hover:border-amber-500/50 hover:text-zinc-950 dark:border-slate-800 dark:bg-[#161923] dark:text-slate-300 dark:hover:border-amber-400/50 dark:hover:text-white"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-4 font-mono text-[11px] text-zinc-500 dark:border-slate-800 dark:text-slate-400">
              <span>Press Ctrl + K to search</span>
              <a
                href="/feed.xml"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-amber-600 hover:underline dark:text-amber-400"
              >
                RSS Feed ↗
              </a>
            </div>
          </aside>
        </section>
      )}

      {/* Full-Width Filter & Search Toolbar */}
      <section className="space-y-3 rounded-xl border border-zinc-200/90 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#151821]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={[
                    "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-amber-500 font-semibold text-zinc-950"
                      : "border border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-slate-700/80 dark:bg-[#1B1F2B] dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white",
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
              placeholder="Search title, tag (#PQC, #DFIR)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-md border border-zinc-300 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-900 placeholder-zinc-400 focus:border-amber-500 focus:outline-none lg:w-72 dark:border-slate-700 dark:bg-[#0E1015] dark:text-white dark:focus:border-amber-400"
            />
            {isFiltered && (
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedDifficulty("All");
                  setSearchQuery("");
                }}
                className="shrink-0 rounded-md border border-zinc-300 px-3 py-1.5 font-mono text-xs text-zinc-600 hover:bg-zinc-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-3 text-xs dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-slate-500">
              Level:
            </span>
            {difficultyLevels.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedDifficulty(lvl)}
                className={[
                  "rounded px-2.5 py-0.5 font-mono text-[11px] transition-colors",
                  selectedDifficulty === lvl
                    ? "bg-zinc-200 font-semibold text-zinc-950 dark:bg-slate-700 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-white",
                ].join(" ")}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-slate-500">
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "latest" | "popular")}
              className="rounded border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0E1015] dark:text-slate-300"
            >
              <option value="latest">Latest Published</option>
              <option value="popular">Most Upvoted</option>
            </select>
          </div>
        </div>
      </section>

      {/* Full-Width 3-Column Research Grid */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white/70 py-16 text-center dark:border-slate-700 dark:bg-[#151821]/60">
          <p className="text-sm font-medium text-zinc-700 dark:text-slate-200">
            No matching writeups found.
          </p>
          <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-slate-400">
            Reset active filters or publish a new entry.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => {
            const saved = bookmarks.includes(post.slug);
            return (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-zinc-400 dark:border-slate-800 dark:bg-[#151821] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] dark:hover:border-slate-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-800 dark:bg-[#1E2330] dark:text-slate-200">
                        {post.category}
                      </span>
                      <span
                        className={[
                          "rounded border px-1.5 py-0.5 font-mono text-[10px]",
                          difficultyBadge(post.difficulty),
                        ].join(" ")}
                      >
                        {post.difficulty}
                      </span>
                    </div>

                    <button
                      onClick={() => handleBookmark(post.slug)}
                      className={[
                        "rounded border px-2 py-0.5 font-mono text-[11px] transition-colors",
                        saved
                          ? "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                          : "border-zinc-200 text-zinc-500 hover:border-zinc-400 hover:text-zinc-900 dark:border-slate-700/80 dark:text-slate-400 dark:hover:border-slate-500 dark:hover:text-white",
                      ].join(" ")}
                    >
                      {saved ? "Saved" : "Save"}
                    </button>
                  </div>

                  <Link href={"/blog/" + post.slug} className="mt-4 block">
                    <h2 className="text-lg font-bold leading-snug text-zinc-950 transition-colors group-hover:text-amber-600 dark:text-white dark:group-hover:text-amber-400">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-slate-400">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-[#1B1F2B] dark:text-slate-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-zinc-200/80 pt-4 font-mono text-xs text-zinc-500 dark:border-slate-800 dark:text-slate-400">
                  <span>{post.readTime}</span>

                  <div className="flex items-center gap-3">
                    <span>▲ {getPostLikes(post.slug)}</span>
                    {post.isCustom && (
                      <button
                        onClick={() => handleDelete(post.slug)}
                        className="text-rose-600 hover:underline dark:text-rose-400"
                      >
                        Delete
                      </button>
                    )}
                    <Link
                      href={"/blog/" + post.slug}
                      className="font-semibold text-zinc-900 transition-transform group-hover:translate-x-0.5 dark:text-amber-400"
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