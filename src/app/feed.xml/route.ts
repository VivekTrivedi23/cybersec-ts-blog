import * as postsData from '@/data/posts';

interface PostItem {
  slug: string;
  title: string;
  excerpt?: string;
  date?: string;
}

export async function GET() {
  const baseUrl = 'https://cybersec-ts-blog.vercel.app';
  const allPosts =
    (Object.values(postsData).find((val) => Array.isArray(val)) as PostItem[] | undefined) ?? [];

  const itemsXml = allPosts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${baseUrl}/blog/${post.slug}</link>
      <guid>${baseUrl}/blog/${post.slug}</guid>
      <description><![CDATA[${post.excerpt ?? ''}]]></description>
    </item>`
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>SecVault.ts — Cybersecurity &amp; Systems Engineering</title>
    <link>${baseUrl}</link>
    <description>Technical research on DFIR, AppSec, AI Security, and Post-Quantum Cryptography.</description>
    ${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}