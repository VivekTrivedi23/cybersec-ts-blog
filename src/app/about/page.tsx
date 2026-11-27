import Link from "next/link";

const ARCHITECTURE_MODULES = [
  {
    title: "App Router & Dynamic Segments",
    detail:
      "Built on Next.js 15 App Router with static routes (/, /saved, /create, /about) and file-based dynamic routing (/blog/[slug]) for individual writeups.",
  },
  {
    title: "Typed Content & Client Persistence",
    detail:
      "Strict TypeScript interfaces enforce post schemas, tags, difficulty tiers, and code snippets across seed research data and browser localStorage.",
  },
  {
    title: "Obsidian-Slate Editorial UI",
    detail:
      "Engineered with IBM Plex Sans and JetBrains Mono over a #0E1015 / #151821 surface hierarchy with amber status accents and Cmd/Ctrl+K command indexing.",
  },
  {
    title: "Interactive Research Workflow",
    detail:
      "Supports instant tag/category filtering, full-text command search, local reading list bookmarks, upvotes, peer discussion notes, and live writeup publishing.",
  },
];

const ROUTE_MAP = [
  { route: "/", purpose: "Primary research index, lead feature, and domain filters" },
  { route: "/blog/[slug]", purpose: "Full technical writeup, syntax block, metadata dossier, and notes" },
  { route: "/create", purpose: "Interactive writeup composer with live index-card preview" },
  { route: "/saved", purpose: "Persistent local reading list for bookmarked articles" },
  { route: "/about", purpose: "System architecture and repository specification" },
];

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-zinc-200/90 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#151821] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
        <span className="inline-block rounded border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">
          SYSTEM ARCHITECTURE // SECVAULT.TS
        </span>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          Cybersecurity &amp; Engineering Research Archive
        </h1>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-600 sm:text-base dark:text-slate-300">
          SecVault.ts is a fast, distraction-free technical publication platform designed for
          security writeups, digital forensics notes, ethical hacking walkthroughs, and TypeScript
          architecture guides.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {ARCHITECTURE_MODULES.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-zinc-200/80 bg-zinc-50/80 p-5 dark:border-slate-800 dark:bg-[#11131A]"
            >
              <h2 className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-zinc-200/80 dark:border-slate-800">
          <div className="border-b border-zinc-200/80 bg-zinc-50 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-zinc-500 dark:border-slate-800 dark:bg-[#11131A] dark:text-slate-400">
            Route Topology
          </div>
          <div className="divide-y divide-zinc-200/80 dark:divide-slate-800">
            {ROUTE_MAP.map((entry) => (
              <div
                key={entry.route}
                className="flex flex-col justify-between gap-1 px-4 py-3 text-xs sm:flex-row sm:items-center sm:gap-4"
              >
                <code className="font-mono font-semibold text-amber-600 dark:text-amber-400">
                  {entry.route}
                </code>
                <span className="text-zinc-600 dark:text-slate-300">{entry.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-6 dark:border-slate-800">
          <Link
            href="/"
            className="inline-block rounded-md bg-amber-500 px-5 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
          >
            Explore Research Index →
          </Link>
          <Link
            href="/create"
            className="inline-block rounded-md border border-zinc-300 px-5 py-2.5 text-xs font-semibold text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
          >
            Publish a Writeup
          </Link>
        </div>
      </section>
    </div>
  );
}