import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "SecVault.ts | Cybersecurity & Engineering Blog",
  description:
    "Dynamic TypeScript blog covering Digital Forensics, AI Security, Cryptography, Ethical Hacking, and Full-Stack Engineering.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="relative flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased transition-colors duration-300 dark:bg-[#070B14] dark:text-slate-100">
        {/* Ambient top lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/15" />
          <div className="absolute top-1/3 -right-32 h-[340px] w-[340px] rounded-full bg-indigo-500/10 blur-[110px] dark:bg-indigo-600/10" />
        </div>

        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-grow px-4 py-8 sm:px-6 sm:py-11">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}