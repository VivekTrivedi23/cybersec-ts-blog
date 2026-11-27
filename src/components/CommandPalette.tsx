"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllPosts } from "@/lib/storage";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface QuickAction {
  id: string;
  label: string;
  hint: string;
  href: string;
}

const QUICK_ACTIONS: QuickAction[] = [
  { id: "feed", label: "Go to Security Feed", hint: "/", href: "/" },
  { id: "create", label: "Publish New Writeup", hint: "/create", href: "/create" },
  { id: "saved", label: "Open Saved Reading List", hint: "/saved", href: "/saved" },
  { id: "about", label: "View System Architecture", hint: "/about", href: "/about" },
];

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [open]);

  if (!open) return null;

  const posts = getAllPosts();
  const q = query.trim().toLowerCase();

  const matchingActions = QUICK_ACTIONS.filter(
    (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
  );

  const matchingPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q))
  );

  const combinedItems = [
    ...matchingActions.map((a) => ({
      key: a.id,
      title: a.label,
      badge: "PAGE",
      meta: a.hint,
      href: a.href,
    })),
    ...matchingPosts.map((p) => ({
      key: p.slug,
      title: p.title,
      badge: p.category,
      meta: p.difficulty,
      href: "/blog/" + p.slug,
    })),
  ];

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  const handleSelect = (href: string) => {
    handleClose();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      handleClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (combinedItems.length ? (prev + 1) % combinedItems.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        combinedItems.length ? (prev - 1 + combinedItems.length) % combinedItems.length : 0
      );
    } else if (e.key === "Enter" && combinedItems[activeIndex]) {
      e.preventDefault();
      handleSelect(combinedItems[activeIndex].href);
    }
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        className="w-full max-w-xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-slate-700/90 dark:bg-[#151821]"
      >
        <div className="flex items-center border-b border-zinc-200 px-4 dark:border-slate-800">
          <span className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400">
            &gt;_
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search writeups, tags (#PQC, #DFIR), or pages..."
            className="w-full bg-transparent px-3 py-3.5 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={handleClose}
            className="rounded border border-zinc-200 px-2 py-0.5 font-mono text-[11px] text-zinc-500 hover:text-zinc-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
          >
            ESC
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {combinedItems.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-zinc-500 dark:text-slate-400">
              NO_MATCHING_RECORDS_FOUND
            </div>
          ) : (
            combinedItems.map((item, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={item.key}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => handleSelect(item.href)}
                  className={[
                    "flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition",
                    active
                      ? "bg-amber-500/15 text-zinc-950 dark:text-amber-200"
                      : "text-zinc-700 hover:bg-zinc-100 dark:text-slate-300 dark:hover:bg-slate-800/50",
                  ].join(" ")}
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{item.title}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 font-mono text-[11px]">
                    <span className="rounded bg-zinc-200/80 px-2 py-0.5 text-zinc-700 dark:bg-[#1E2330] dark:text-amber-300">
                      {item.badge}
                    </span>
                    <span className="text-zinc-400 dark:text-slate-400">{item.meta}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200/80 bg-zinc-50 px-4 py-2 font-mono text-[11px] text-zinc-500 dark:border-slate-800 dark:bg-[#11131A] dark:text-slate-400">
          <span>↑↓ Navigate · Enter Open</span>
          <span>SecVault.ts Index</span>
        </div>
      </div>
    </div>
  );
}