"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { createSlug, saveCustomPost } from "@/lib/storage";

export default function CreatePostPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("Vivek Trivedi");
  const [category, setCategory] = useState("Cybersecurity");
  const [difficulty, setDifficulty] = useState<BlogPost["difficulty"]>("Intermediate");
  const [tagsInput, setTagsInput] = useState("AppSec, Research");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [codeText, setCodeText] = useState("");

  const parsedTags = tagsInput
    .split(",")
    .map((t) => t.trim().replace(/^#/, ""))
    .filter(Boolean);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const readMinutes = Math.max(1, Math.ceil(wordCount / 200));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const paragraphs = content
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const slug = createSlug(title);

    saveCustomPost({
      slug,
      title: title.trim(),
      author: author.trim() || "Vivek Trivedi",
      category,
      difficulty,
      tags: parsedTags.length > 0 ? parsedTags : ["Security"],
      date: new Date().toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      readTime: readMinutes + " min read",
      excerpt:
        excerpt.trim() ||
        paragraphs[0]?.slice(0, 145) + (paragraphs[0]?.length > 145 ? "..." : ""),
      content: paragraphs,
      codeSnippet: codeText.trim()
        ? {
            language: "code",
            filename: "snippet.txt",
            code: codeText.trim(),
          }
        : undefined,
      isCustom: true,
    });

    router.push("/blog/" + slug);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200/90 pb-5 dark:border-slate-800">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Research Composer
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            Publish Technical Writeup
          </h1>
        </div>
        <Link
          href="/"
          className="font-mono text-xs text-zinc-500 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-white"
        >
          ← Back to Index
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left 8 Columns: Writeup Form */}
        <section className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8 dark:border-slate-800 dark:bg-[#151821] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-slate-300">
                Article Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Analyzing Suspicious PCAP Streams with Python"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-2 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0E1015] dark:text-white dark:focus:border-amber-400"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-slate-300">
                  Author
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="mt-2 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0E1015] dark:text-white dark:focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-slate-300">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-2 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0E1015] dark:text-white dark:focus:border-amber-400"
                >
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Digital Forensics">Digital Forensics</option>
                  <option value="Ethical Hacking">Ethical Hacking</option>
                  <option value="Web Security">Web Security</option>
                  <option value="TypeScript">TypeScript</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-slate-300">
                  Difficulty
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as BlogPost["difficulty"])}
                  className="mt-2 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0E1015] dark:text-white dark:focus:border-amber-400"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-slate-300">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="mt-2 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3.5 py-2 font-mono text-xs text-zinc-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0E1015] dark:text-white dark:focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-slate-300">
                Executive Summary / Excerpt
              </label>
              <input
                type="text"
                placeholder="Short overview displayed on the home feed card..."
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                className="mt-2 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0E1015] dark:text-white dark:focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-slate-300">
                Article Content *
              </label>
              <textarea
                required
                rows={7}
                placeholder="Write your full writeup here. Press Enter between paragraphs..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="mt-2 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 placeholder-zinc-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0E1015] dark:text-white dark:focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-slate-300">
                Optional Code / Command Snippet
              </label>
              <textarea
                rows={5}
                placeholder="Paste a command, payload example, or TypeScript snippet..."
                value={codeText}
                onChange={(e) => setCodeText(e.target.value)}
                className="mt-2 w-full rounded-md border border-zinc-300 bg-zinc-950 px-3.5 py-2.5 font-mono text-xs leading-relaxed text-emerald-300 placeholder-slate-500 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0D12] dark:focus:border-amber-400"
              />
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-zinc-200/80 pt-5 dark:border-slate-800">
              <button
                type="button"
                onClick={() => router.push("/")}
                className="rounded-md border border-zinc-300 px-4 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-amber-500 px-5 py-2 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
              >
                Publish Writeup →
              </button>
            </div>
          </form>
        </section>

        {/* Right 4 Columns: Live Card Preview & Telemetry */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#151821]">
              <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3 font-mono text-xs dark:border-slate-800">
                <span className="uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  Live Card Preview
                </span>
                <span className="text-amber-600 dark:text-amber-400">DYNAMIC</span>
              </div>

              <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50/80 p-4 dark:border-slate-800 dark:bg-[#11131A]">
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="rounded bg-zinc-200/80 px-2 py-0.5 text-zinc-800 dark:bg-[#1E2330] dark:text-slate-200">
                    {category}
                  </span>
                  <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-amber-700 dark:text-amber-300">
                    {difficulty}
                  </span>
                </div>

                <h2 className="mt-3 text-base font-bold leading-snug text-zinc-950 dark:text-white">
                  {title.trim() || "Untitled Security Research Note"}
                </h2>

                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600 dark:text-slate-400">
                  {excerpt.trim() ||
                    content.trim().slice(0, 140) ||
                    "Your summary or opening paragraph will appear here on the main research index."}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(parsedTags.length > 0 ? parsedTags : ["Security"]).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-zinc-200/70 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-[#1B1F2B] dark:text-slate-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-zinc-200/80 pt-3 font-mono text-[11px] text-zinc-500 dark:border-slate-800 dark:text-slate-400">
                  <span>{readMinutes} min read</span>
                  <span>By {author.trim() || "Vivek Trivedi"}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-slate-400">
                <span>Word count: {wordCount}</span>
                <span>Route: /blog/[slug]</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}