import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ",/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cybersec-ts-blog.vercel.app"),
  title: {
    default: "SecVault.ts — Security Research & Systems Engineering",
    template: "%s — SecVault.ts",
  },
  description:
    "Technical writeups on Digital Forensics, AI Security, Post-Quantum Cryptography, and Systems Engineering.",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    title: "SecVault.ts — Security Research & Systems Engineering",
    description:
      "Technical writeups on Digital Forensics, AI Security, Post-Quantum Cryptography, and Systems Engineering.",
    url: "https://cybersec-ts-blog.vercel.app",
    siteName: "SecVault.ts",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-[#FAFAFA] text-zinc-900 antialiased selection:bg-amber-500/20 selection:text-amber-900 dark:bg-[#0A0A0A] dark:text-zinc-100 dark:selection:bg-amber-400/20 dark:selection:text-amber-200">
        <Navbar />
        <main className="mx-auto w-full max-w-4xl grow px-4 py-10 sm:px-6 sm:py-14">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}