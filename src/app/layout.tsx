import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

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
    <html
      lang="en"
      className={`dark ${plexSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-canvas-grid flex min-h-screen flex-col bg-[#F4F4F6] text-zinc-900 antialiased selection:bg-amber-500/20 selection:text-amber-900 dark:bg-[#0E1015] dark:text-zinc-100 dark:selection:bg-amber-400/20 dark:selection:text-amber-200">
        <Navbar />
        <main className="mx-auto w-full max-w-7xl grow px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}