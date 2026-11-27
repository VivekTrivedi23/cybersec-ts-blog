"use client";

import { useEffect, useState, FormEvent } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { BlogPost, CommentItem } from "@/types/blog";
import {
  getPostBySlug,
  getAllPosts,
  getPostLikes,
  incrementPostLike,
  isBookmarked,
  toggleBookmark,
  getCommentsForPost,
  addCommentToPost,
} from "@/lib/storage";

export default function BlogPostPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const [post, setPost] = useState<BlogPost | null | undefined>(undefined);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [likes, setLikes] = useState<number>(0);
  const [hasLiked, setHasLiked] = useState<boolean>(false);
  const [saved, setSaved] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);

  const [comments, setComments] = useState<CommentItem[]>([]);
  const [commentAuthor, setCommentAuthor] = useState<string>("");
  const [commentText, setCommentText] = useState<string>("");

  useEffect(() => {
    if (!slug) return;
    const found = getPostBySlug(slug);
    setPost(found ?? null);
    setLikes(getPostLikes(slug));
    setSaved(isBookmarked(slug));
    setComments(getCommentsForPost(slug));

    const others = getAllPosts()
      .filter((p) => p.slug !== slug)
      .slice(0, 2);
    setRelatedPosts(others);
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalHeight <= 0) {
        setProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
      setProgress(pct);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLike = () => {
    if (!slug || hasLiked) return;
    setLikes(incrementPostLike(slug));
    setHasLiked(true);
  };

  const handleBookmark = () => {
    if (!slug) return;
    setSaved(toggleBookmark(slug));
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!slug || !commentText.trim()) return;
    const updated = addCommentToPost(slug, commentAuthor, commentText);
    setComments(updated);
    setCommentText("");
  };

  if (post === undefined) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white/90 p-10 text-center font-mono text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
        Decrypting article...
      </div>
    );
  }

  if (post === null) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-mono text-2xl font-bold text-rose-500">404 // POST_NOT_FOUND</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          The requested article slug does not exist in the repository.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-400"
        >
          ← Return to Feed
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      {/* Reading progress bar */}
      <div className="fixed left-0 top-16 z-30 h-1 w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-all duration-150"
          style={{ width: progress + "%" }}
        />
      </div>

      <article className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-xl sm:p-11 dark:border-slate-800/90 dark:bg-slate-900/90">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
          >
            ← Back to all articles
          </Link>

          <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-500 dark:bg-slate-950 dark:text-slate-400">
            /blog/{post.slug}
          </span>
        </div>

        <header className="mt-6 border-b border-slate-100 pb-7 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-md bg-cyan-500/15 px-2.5 py-1 font-semibold text-cyan-700 dark:text-cyan-300">
              {post.category}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {post.difficulty}
            </span>
            <span className="text-slate-500 dark:text-slate-400">{post.date}</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 dark:text-slate-400">{post.readTime}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {post.title}
          </h1>

          {/* Executive Brief Callout */}
          <blockquote className="mt-5 rounded-r-xl border-l-4 border-cyan-500 bg-slate-50 px-4 py-3.5 text-sm leading-relaxed text-slate-700 sm:text-base dark:bg-slate-950/80 dark:text-slate-300">
            {post.excerpt}
          </blockquote>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-slate-500 dark:text-slate-400">
              Author:{" "}
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {post.author}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-cyan-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        <div className="mt-8 space-y-5 text-base leading-8 text-slate-700 dark:text-slate-300">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {post.codeSnippet && (
          <div className="mt-9 overflow-hidden rounded-2xl border border-slate-800 bg-[#050811] text-slate-100 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/90 px-4 py-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="ml-2 font-mono text-slate-300">
                  {post.codeSnippet.filename}
                </span>
                <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] uppercase text-cyan-300">
                  {post.codeSnippet.language}
                </span>
              </div>
              <button
                onClick={() => handleCopyCode(post.codeSnippet!.code)}
                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-500/50 hover:bg-slate-700"
              >
                {copiedCode ? "✓ Copied" : "Copy Code"}
              </button>
            </div>
            <pre className="overflow-x-auto p-5 text-xs leading-relaxed text-emerald-300 sm:text-sm">
              <code>{post.codeSnippet.code}</code>
            </pre>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleLike}
              className={[
                "rounded-xl px-4 py-2 text-sm font-bold transition",
                hasLiked
                  ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25"
                  : "bg-slate-100 text-slate-800 hover:bg-cyan-500/20 dark:bg-slate-800 dark:text-slate-200",
              ].join(" ")}
            >
              ▲ Upvote ({likes})
            </button>

            <button
              onClick={handleBookmark}
              className={[
                "rounded-xl border px-4 py-2 text-sm font-semibold transition",
                saved
                  ? "border-amber-500/40 bg-amber-500/15 text-amber-600 dark:text-amber-300"
                  : "border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
              ].join(" ")}
            >
              {saved ? "★ Bookmarked" : "☆ Bookmark"}
            </button>

            <button
              onClick={handleCopyLink}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {copiedLink ? "✓ Link Copied" : "Share Link"}
            </button>
          </div>

          <Link
            href="/create"
            className="text-sm font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
          >
            + Write a response post
          </Link>
        </div>
      </article>

      {/* Discussion Section */}
      <section className="mt-8 rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-sm sm:p-8 dark:border-slate-800/90 dark:bg-slate-900/85">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Discussion ({comments.length})
        </h2>

        <form onSubmit={handleCommentSubmit} className="mt-4 space-y-3">
          <input
            type="text"
            placeholder="Your name or handle (optional)"
            value={commentAuthor}
            onChange={(e) => setCommentAuthor(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:border-cyan-500 focus:outline-none sm:w-72 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          <textarea
            required
            rows={3}
            placeholder="Share a technical note, question, or observation on this post..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          <button
            type="submit"
            className="rounded-xl bg-cyan-500 px-5 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            Post Comment
          </button>
        </form>

        {comments.length > 0 && (
          <div className="mt-6 space-y-4 border-t border-slate-100 pt-6 dark:border-slate-800">
            {comments.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/80"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-800 dark:text-cyan-300">{c.author}</span>
                  <span>{c.createdAt}</span>
                </div>
                <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">{c.text}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {relatedPosts.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
            Continue Reading
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                href={"/blog/" + item.slug}
                className="cyber-card rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  {item.category}
                </span>
                <h3 className="mt-1 font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                  {item.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}