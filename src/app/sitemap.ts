import type { MetadataRoute } from 'next';

import { getPosts } from '@/features/blog';

const BASE_URL = 'https://www.vince-amazing.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts().catch(() => []);

  return [
    { url: BASE_URL, changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE_URL}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/photos`, changeFrequency: 'monthly', priority: 0.6 },
    ...posts.map((post) => ({
      url: `${BASE_URL}/blog/${post.id}`,
      lastModified: post.publishedAt,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
