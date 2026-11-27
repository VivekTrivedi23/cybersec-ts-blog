import type { MetadataRoute } from 'next';
import * as postsData from '@/data/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://cybersec-ts-blog.vercel.app';

  const allPosts =
    (Object.values(postsData).find((val) => Array.isArray(val)) as
      | { slug: string }[]
      | undefined) ?? [];

  const articleUrls: MetadataRoute.Sitemap = allPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    { url: baseUrl, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.6 },
    { url: `${baseUrl}/create`, lastModified: new Date(), priority: 0.5 },
    ...articleUrls,
  ];
}