import type { MetadataRoute } from 'next';
import { POSTS } from '@/data/posts'; // adjust export name if yours is named posts

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://cybersec-ts-blog.vercel.app';

  const articleUrls = POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    { url: baseUrl, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.6 },
    { url: `${baseUrl}/create`, lastModified: new Date(), priority: 0.5 },
    ...articleUrls,
  ];
}