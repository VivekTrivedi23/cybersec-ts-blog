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
      .slice(0, 3);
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

  const difficultyBadge = (level: BlogPost["difficulty"]) => {
    if (level === "Advanced") {
      return "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400";
    }
    if (level === "Intermediate") {
      return "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300";
    }
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400";
  };

  if (post === undefined) {
    return (
      <div className="rounded-xl border border-zinc-200/90 bg-white p-12 text-center font-mono text-xs text-zinc-500 dark:border-slate-800 dark:bg-[#151821] dark:text-slate-400">
        LOADING_WRITEUP...
      </div>
    );
  }

  if (post === null) {
    return (
      <div className="rounded-xl border border-zinc-200/90 bg-white p-12 text-center dark:border-slate-800 dark:bg-[#151821]">
        <h1 className="font-mono text-xl font-bold text-rose-600 dark:text-rose-400">
          404 // WRITEUP_NOT_FOUND
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-slate-400">
          The requested article slug does not exist in the repository.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-md bg-amber-500 px-5 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
        >
          ← Return to Index
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Crisp hairline reading progress bar */}
      <div className="fixed left-0 top-[57px] z-30 h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-amber-500 transition-all duration-150"
          style={{ width: progress + "%" }}
        />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main 8-Column Article & Discussion */}
        <div className="space-y-8 lg:col-span-8">
          <article className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#151821] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href="/"
                className="inline-flex items-center font-mono text-xs font-medium text-amber-600 hover:underline dark:text-amber-400"
              >
                ← Back to Index
              </Link>

              <span className="rounded border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-slate-800 dark:bg-[#11131A] dark:text-slate-400">
                /blog/{post.slug}
              </span>
            </div>

            <header className="mt-6 border-b border-zinc-200/80 pb-7 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="rounded bg-amber-500/10 px-2.5 py-0.5 font-mono font-semibold text-amber-700 dark:text-amber-400">
                  {post.category}
                </span>
                <span
                  className={[
                    "rounded border px-2 py-0.5 font-mono text-[11px]",
                    difficultyBadge(post.difficulty),
                  ].join(" ")}
                >
                  {post.difficulty}
                </span>
                <span className="font-mono text-zinc-500 dark:text-slate-400">{post.date}</span>
                <span className="text-zinc-300 dark:text-slate-700">•</span>
                <span className="font-mono text-zinc-500 dark:text-slate-400">{post.readTime}</span>
              </div>

              <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
                {post.title}
              </h1>

              {/* Executive Brief Callout */}
              <blockquote className="mt-6 rounded-r-lg border-l-2 border-amber-500 bg-zinc-50/90 px-4 py-3.5 text-sm leading-relaxed text-zinc-700 sm:text-base dark:bg-[#11131A] dark:text-slate-300">
                {post.excerpt}
              </blockquote>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="font-mono text-xs text-zinc-500 dark:text-slate-400">
                  Author:{" "}
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    {post.author}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-zinc-100 px-2.5 py-0.5 font-mono text-xs text-zinc-600 dark:bg-[#1B1F2B] dark:text-slate-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </header>

            <div className="mt-8 space-y-5 text-[15px] leading-7 text-zinc-700 sm:text-base sm:leading-8 dark:text-slate-300">
              {post.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {post.codeSnippet && (
              <div className="mt-9 overflow-hidden rounded-xl border border-slate-800 bg-[#0B0D12] text-slate-100">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#11131A] px-4 py-2.5 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 font-mono text-slate-300">
                      {post.codeSnippet.filename}
                    </span>
                    <span className="rounded bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] uppercase text-amber-400">
                      {post.codeSnippet.language}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(post.codeSnippet!.code)}
                    className="rounded border border-slate-700 bg-[#181C27] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-amber-400/50 hover:text-amber-300"
                  >
                    {copiedCode ? "✓ Copied" : "Copy Code"}
                  </button>
                </div>
                <pre className="overflow-x-auto p-5 text-xs leading-relaxed text-emerald-300 sm:text-sm">
                  <code>{post.codeSnippet.code}</code>
                </pre>
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/80 pt-6 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleLike}
                  className={[
                    "rounded-md px-4 py-2 font-mono text-xs font-bold transition",
                    hasLiked
                      ? "bg-amber-500 text-zinc-950"
                      : "border border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-amber-500/50 dark:border-slate-700 dark:bg-[#1B1F2B] dark:text-slate-200 dark:hover:border-amber-400/50",
                  ].join(" ")}
                >
                  ▲ Upvote ({likes})
                </button>

                <button
                  type="button"
                  onClick={handleBookmark}
                  className={[
                    "rounded-md border px-4 py-2 font-mono text-xs font-semibold transition",
                    saved
                      ? "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                      : "border-zinc-200 text-zinc-700 hover:border-zinc-400 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500",
                  ].join(" ")}
                >
                  {saved ? "★ Saved" : "☆ Save"}
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="rounded-md border border-zinc-200 px-4 py-2 font-mono text-xs font-semibold text-zinc-700 transition hover:border-zinc-400 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500"
                >
                  {copiedLink ? "✓ Link Copied" : "Share Link"}
                </button>
              </div>

              <Link
                href="/create"
                className="font-mono text-xs font-semibold text-amber-600 hover:underline dark:text-amber-400"
              >
                + Write a response post
              </Link>
            </div>
          </article>

          {/* Discussion Section */}
          <section className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#151821]">
            <h2 className="text-base font-bold text-zinc-950 dark:text-white">
              Peer Notes &amp; Discussion ({comments.length})
            </h2>

            <form onSubmit={handleCommentSubmit} className="mt-4 space-y-3">
              <input
                type="text"
                placeholder="Your name or handle (optional)"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
                className="w-full rounded-md border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-amber-500 focus:outline-none sm:w-72 dark:border-slate-700 dark:bg-[#0E1015] dark:text-white dark:focus:border-amber-400"
              />
              <textarea
                required
                rows={3}
                placeholder="Share a technical note, question, or observation on this writeup..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full rounded-md border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0E1015] dark:text-white dark:focus:border-amber-400"
              />
              <button
                type="submit"
                className="rounded-md bg-amber-500 px-5 py-2 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
              >
                Post Note
              </button>
            </form>

            {comments.length > 0 && (
              <div className="mt-6 space-y-3 border-t border-zinc-200/80 pt-6 dark:border-slate-800">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-lg border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-slate-800 dark:bg-[#11131A]"
                  >
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-500 dark:text-slate-400">
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        {c.author}
                      </span>
                      <span>{c.createdAt}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-700 dark:text-slate-300">{c.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right 4-Column Sticky Dossier & Related Writeups */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#151821]">
              <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3 font-mono text-xs dark:border-slate-800">
                <span className="uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  Document Metadata
                </span>
                <span className="text-amber-600 dark:text-amber-400">VERIFIED</span>
              </div>

              <dl className="mt-4 space-y-3 font-mono text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-slate-400">Author</dt>
                  <dd className="font-semibold text-zinc-900 dark:text-white">{post.author}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-slate-400">Published</dt>
                  <dd className="text-zinc-800 dark:text-slate-200">{post.date}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-slate-400">Domain</dt>
                  <dd className="text-zinc-800 dark:text-slate-200">{post.category}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-slate-400">Complexity</dt>
                  <dd className="text-zinc-800 dark:text-slate-200">{post.difficulty}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-slate-400">Read Time</dt>
                  <dd className="text-zinc-800 dark:text-slate-200">{post.readTime}</dd>
                </div>
              </dl>

              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-zinc-200/80 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handleLike}
                  className={[
                    "rounded-md py-2 font-mono text-xs font-bold transition",
                    hasLiked
                      ? "bg-amber-500 text-zinc-950"
                      : "border border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-amber-500/50 dark:border-slate-700 dark:bg-[#1B1F2B] dark:text-slate-200",
                  ].join(" ")}
                >
                  ▲ {likes}
                </button>
                <button
                  type="button"
                  onClick={handleBookmark}
                  className={[
                    "rounded-md border py-2 font-mono text-xs font-semibold transition",
                    saved
                      ? "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                      : "border-zinc-200 text-zinc-700 hover:border-zinc-400 dark:border-slate-700 dark:text-slate-300",
                  ].join(" ")}
                >
                  {saved ? "★ Saved" : "☆ Save"}
                </button>
              </div>
            </div>

            {relatedPosts.length > 0 && (
              <div className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#151821]">
                <h2 className="border-b border-zinc-200/80 pb-3 font-mono text-xs uppercase tracking-wider text-zinc-500 dark:border-slate-800 dark:text-slate-400">
                  Related Writeups
                </h2>
                <div className="mt-4 space-y-3">
                  {relatedPosts.map((item) => (
                    <Link
                      key={item.slug}
                      href={"/blog/" + item.slug}
                      className="group block rounded-lg border border-zinc-200/80 bg-zinc-50/70 p-3.5 transition hover:border-amber-500/50 dark:border-slate-800 dark:bg-[#11131A] dark:hover:border-amber-400/50"
                    >
                      <span className="font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                        {item.category}
                      </span>
                      <h3 className="mt-1 text-sm font-bold leading-snug text-zinc-900 transition-colors group-hover:text-amber-600 dark:text-white dark:group-hover:text-amber-400">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-zinc-600 dark:text-slate-400">
                        {item.excerpt}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}