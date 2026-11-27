export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto max-w-5xl px-4">
        <p className="font-mono font-semibold text-slate-800 dark:text-slate-200">
          SecVault.ts — Cybersecurity &amp; Full-Stack Engineering Blog
        </p>
        <p className="mt-1 text-xs">
          Built with Next.js App Router, Strict TypeScript &amp; Tailwind CSS • Deployed on Vercel
        </p>
      </div>
    </footer>
  );
}
