import type { Metadata } from 'next';

import { PostAdapter, Posts, getPosts } from '@/features/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Engineering writing by Lineng Cao — notes on software, systems, and building things like Castable.',
  alternates: { canonical: '/blog' },
};

// Rendered per request — same reasoning as /photos: the Redis cache only
// earns its keep when pages are served at runtime, not baked at build time.
export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const posts = await getPosts();
  const postEls = PostAdapter.toPostElements(posts);

  return (
    <div className="p-5 pr-12 md:p-10 md:pr-16 font-sans font-extralight w-full pb-16">
      <Posts posts={postEls} />
    </div>
  );
}
