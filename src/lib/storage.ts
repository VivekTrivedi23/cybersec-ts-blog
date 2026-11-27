"use client";

import { BlogPost, CommentItem } from "@/types/blog";
import { defaultPosts } from "@/data/posts";

const POSTS_KEY = "secvault_custom_posts_v2";
const LIKES_KEY = "secvault_likes_v2";
const BOOKMARKS_KEY = "secvault_bookmarks_v2";
const COMMENTS_KEY = "secvault_comments_v2";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getCustomPosts(): BlogPost[] {
  return readJson<BlogPost[]>(POSTS_KEY, []);
}

export function getAllPosts(): BlogPost[] {
  return [...getCustomPosts(), ...defaultPosts];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function saveCustomPost(newPost: BlogPost): void {
  const existing = getCustomPosts();
  writeJson(POSTS_KEY, [newPost, ...existing]);
}

export function deleteCustomPost(slug: string): void {
  const existing = getCustomPosts();
  writeJson(
    POSTS_KEY,
    existing.filter((post) => post.slug !== slug)
  );
}

export function createSlug(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return (base || "post") + "-" + Date.now().toString().slice(-4);
}

export function getLikesMap(): Record<string, number> {
  return readJson<Record<string, number>>(LIKES_KEY, {
    "digital-forensics-metadata-network-artifacts": 24,
    "defending-typescript-apps-xss-csrf": 19,
    "ethical-hacking-recon-methodology": 31,
    "breaking-and-fixing-jwt-authentication": 27,
  });
}

export function getPostLikes(slug: string): number {
  const map = getLikesMap();
  return map[slug] ?? 7;
}

export function incrementPostLike(slug: string): number {
  const map = getLikesMap();
  const next = (map[slug] ?? 7) + 1;
  map[slug] = next;
  writeJson(LIKES_KEY, map);
  return next;
}

export function getBookmarkedSlugs(): string[] {
  return readJson<string[]>(BOOKMARKS_KEY, []);
}

export function isBookmarked(slug: string): boolean {
  return getBookmarkedSlugs().includes(slug);
}

export function toggleBookmark(slug: string): boolean {
  const current = getBookmarkedSlugs();
  const exists = current.includes(slug);
  const updated = exists ? current.filter((s) => s !== slug) : [slug, ...current];
  writeJson(BOOKMARKS_KEY, updated);
  return !exists;
}

export function getCommentsForPost(slug: string): CommentItem[] {
  const all = readJson<Record<string, CommentItem[]>>(COMMENTS_KEY, {});
  return all[slug] ?? [];
}

export function addCommentToPost(slug: string, author: string, text: string): CommentItem[] {
  const all = readJson<Record<string, CommentItem[]>>(COMMENTS_KEY, {});
  const newComment: CommentItem = {
    id: Date.now().toString(),
    author: author.trim() || "Security Reader",
    text: text.trim(),
    createdAt: new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  };
  const updatedList = [newComment, ...(all[slug] ?? [])];
  all[slug] = updatedList;
  writeJson(COMMENTS_KEY, all);
  return updatedList;
}
