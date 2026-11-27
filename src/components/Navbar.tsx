"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CommandPalette from "@/components/CommandPalette";

export default function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("secvault_theme");
    const isDark = saved ? saved === "dark" : true;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("secvault_theme", next ? "dark" : "light");
  };

  const navLinks = [
    { href: "/", label: "Feed" },
    { href: "/saved", label: "Saved" },
    { href: "/create", label: "+ Publish" },
    { href: "/about", label: "About" },
  ];

  return (
    <>
      <nav className="glass-nav sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 dark:border-slate-800/80 dark:bg-[#070B14]/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="group flex items-center gap-3 text-lg font-extrabold tracking-tight">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 font-mono text-sm font-bold text-cyan-600 ring-1 ring-cyan-500/40 transition group-hover:ring-cyan-400 dark:text-cyan-400">
              &gt;_
            </span>
            <div className="flex flex-col">
              <span className="leading-none text-slate-900 dark:text-white">
                SecVault<span className="text-cyan-600 dark:text-cyan-400">.ts</span>
              </span>
              <span className="mt-0.5 hidden font-mono text-[10px] font-medium tracking-widest text-slate-400 sm:inline">
                INFRA // APPSEC // DFIR
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1 sm:gap-1.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/" || pathname.startsWith("/blog/")
                  : pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "rounded-lg px-2.5 py-1.5 text-sm font-medium transition-all sm:px-3",
                    isActive
                      ? "bg-cyan-500/15 text-cyan-700 ring-1 ring-cyan-500/30 dark:text-cyan-300"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-white",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}

            <button
              onClick={() => setPaletteOpen(true)}
              title="Quick Search (Ctrl + K)"
              className="ml-1 hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 font-mono text-xs text-slate-600 transition hover:border-cyan-500/40 hover:text-slate-900 md:inline-flex dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-400 dark:hover:text-cyan-300"
            >
              <span>Search</span>
              <kbd className="rounded bg-white px-1.5 py-0.5 text-[10px] text-slate-500 shadow-sm dark:bg-slate-800 dark:text-slate-300">
                Ctrl K
              </kbd>
            </button>

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Switch Dark / Light Theme"
              className="ml-1 rounded-lg border border-slate-200 bg-white/70 px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-cyan-500/40 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {dark ? "☀ Light" : "☾ Dark"}
            </button>
          </div>
        </div>
      </nav>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}