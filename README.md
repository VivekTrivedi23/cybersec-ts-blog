# SecVault.ts — Cybersecurity & Full-Stack Dynamic Blog

A dynamic cybersecurity and software engineering blog built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, configured for zero-config deployment on **Vercel**.

## Features
- **Dynamic Routing (`/blog/[slug]`)**: Separate dedicated page for every article with reading progress bar, copyable terminal code snippets, upvotes, bookmarks, and comments.
- **Cybersecurity & Tech Articles**: Pre-loaded writeups on Digital Forensics (DFIR), Web Security (XSS/CSRF), Ethical Hacking Recon, JWT Security, Zero-Trust Architecture, and TypeScript Routing.
- **Interactive Post Publishing (`/create`)**: Publish new articles with custom tags, difficulty levels, and optional code blocks.
- **Saved Reading List (`/saved`)**: Bookmark articles for quick access.
- **Dark / Light Mode Toggle**: Sleek Cyber-Slate dark mode by default with instant theme switching.

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy on Vercel

1. Push this folder to a public GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Click **Deploy**.
