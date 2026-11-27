"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const paragraphs = content
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim().replace(/^#/, ""))
      .filter(Boolean);

    const slug = createSlug(title);
    const wordCount = content.trim().split(/\s+/).length;
    const readMinutes = Math.max(1, Math.ceil(wordCount / 200));

    saveCustomPost({
      slug,
      title: title.trim(),
      author: author.trim() || "Vivek Trivedi",
      category,
      difficulty,
      tags: tags.length > 0 ? tags : ["Security"],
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
    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/90">
      <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
        Publish New Security / Tech Post
      </h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Generates a dedicated dynamic route (/blog/[slug]) immediately.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Article Title *
          </label>
          <input
            type="text"
            required
            placeholder="e.g., Analyzing Suspicious PCAP Streams with Python"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Author
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="Digital Forensics">Digital Forensics</option>
              <option value="Ethical Hacking">Ethical Hacking</option>
              <option value="Web Security">Web Security</option>
              <option value="TypeScript">TypeScript</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Difficulty
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as BlogPost["difficulty"])}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Tags (comma-separated)
          </label>
          <input
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Summary / Excerpt
          </label>
          <input
            type="text"
            placeholder="Short overview displayed on the home feed card..."
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Article Content *
          </label>
          <textarea
            required
            rows={6}
            placeholder="Write your full writeup here. Press Enter between paragraphs..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Optional Code / Command Snippet
          </label>
          <textarea
            rows={4}
            placeholder="Paste a command, payload example, or TypeScript snippet..."
            value={codeText}
            onChange={(e) => setCodeText(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 font-mono text-xs focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-emerald-300"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-cyan-500 px-5 py-2 text-sm font-bold text-slate-950 shadow-sm hover:bg-cyan-400"
          >
            Publish Article
          </button>
        </div>
      </form>
    </div>
  );
}
