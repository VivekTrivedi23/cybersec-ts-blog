import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-16 w-full border-t border-zinc-200/90 bg-white/80 dark:border-slate-800/90 dark:bg-[#12151E]/85">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            <span className="text-amber-600 dark:text-amber-400">&gt;_</span>
            <span>SecVault.ts</span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-slate-400">
            Security research &amp; systems engineering archive built with Next.js App Router and TypeScript.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-zinc-500 dark:text-slate-400">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">
            Index
          </Link>
          <Link href="/saved" className="hover:text-zinc-900 dark:hover:text-white">
            Saved
          </Link>
          <Link href="/create" className="hover:text-zinc-900 dark:hover:text-white">
            Write
          </Link>
          <Link href="/about" className="hover:text-zinc-900 dark:hover:text-white">
            About
          </Link>
          <a
            href="/feed.xml"
            target="_blank"
            rel="noreferrer"
            className="text-amber-600 hover:underline dark:text-amber-400"
          >
            RSS
          </a>
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-900 dark:hover:text-white"
          >
            Sitemap
          </a>
        </div>
      </div>

      <div className="border-t border-zinc-200/70 dark:border-slate-800/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 font-mono text-[11px] text-zinc-400 sm:px-6 lg:px-8 dark:text-slate-500">
          <span>© {new Date().getFullYear()} Vivek Trivedi · SecVault.ts</span>
          <span>HSTS · X-FRAME-DENY · NOSNIFF</span>
        </div>
      </div>
    </footer>
  );
}