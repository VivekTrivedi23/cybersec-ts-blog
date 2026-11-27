import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900/90">
      <span className="inline-block rounded-full bg-cyan-500/15 px-3 py-1 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
        SYSTEM ARCHITECTURE
      </span>
      <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
        About SecVault.ts
      </h1>

      <p className="mt-4 leading-relaxed text-slate-700 dark:text-slate-300">
        <strong>SecVault.ts</strong> is a dynamic cybersecurity and software engineering blog built
        with <strong>TypeScript</strong>, <strong>Next.js (App Router)</strong>, and{" "}
        <strong>Tailwind CSS</strong>.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <h2 className="font-mono text-sm font-bold text-cyan-600 dark:text-cyan-400">
            01. Dynamic Routing (/blog/[slug])
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Every article resolves dynamically via URL slug parameters, complete with reading
            progress indicators, syntax blocks, upvotes, and per-post comments.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <h2 className="font-mono text-sm font-bold text-cyan-600 dark:text-cyan-400">
            02. Strict TypeScript Contracts
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            All blog posts, code snippets, bookmarks, and discussion items adhere to compile-time
            TypeScript interfaces.
          </p>
        </div>
      </div>

      <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
        <Link
          href="/"
          className="inline-block rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-400"
        >
          Explore Security Writeups →
        </Link>
      </div>
    </div>
  );
}
