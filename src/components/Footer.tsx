import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200/90 bg-white/80 dark:border-slate-800/90 dark:bg-[#12151E]/80 print:hidden">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            <span className="text-amber-600 dark:text-amber-400">&gt;_</span>
            <span>
              SecVault<span className="text-zinc-400 dark:text-slate-500">.ts</span>
            </span>
          </div>
          <p className="mt-1.5 font-mono text-xs text-zinc-500 dark:text-slate-400">
            Next.js 15 App Router · TypeScript · Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-zinc-500 dark:text-slate-400">
          <Link href="/" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
            Index
          </Link>
          <Link
            href="/saved"
            className="transition-colors hover:text-zinc-900 dark:hover:text-white"
          >
            Saved
          </Link>
          <Link
            href="/create"
            className="transition-colors hover:text-zinc-900 dark:hover:text-white"
          >
            Write
          </Link>
          <Link
            href="/about"
            className="transition-colors hover:text-zinc-900 dark:hover:text-white"
          >
            About
          </Link>
          <a
            href="/feed.xml"
            className="transition-colors hover:text-amber-600 dark:hover:text-amber-400"
          >
            RSS
          </a>
        </div>

        <div className="font-mono text-xs text-zinc-500 dark:text-slate-400">
          © {new Date().getFullYear()} Vivek Trivedi
        </div>
      </div>
    </footer>
  );
}