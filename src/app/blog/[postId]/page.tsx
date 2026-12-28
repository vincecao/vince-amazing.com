
import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { Post, PostAdapter, getPostById } from '@/features/blog';

interface PageProps {
  params: Promise<{
    postId: string;
  }>;
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { postId } = await props.params;
  const post = await getPostById(postId);
  if (!post) return {};

  const description =
    post.excerpt ?? post.content.replace(/[#*_`>\[\]]/g, '').replace(/\s+/g, ' ').trim().slice(0, 160);

  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${post.id}` },
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      publishedTime: post.publishedAt.toISOString(),
      authors: ['Lineng Cao'],
      tags: post.tags,
    },
    twitter: { card: 'summary', title: post.title, description },
  };
}

async function PostPage(props: PageProps) {
  const params = await props.params;
  const { postId } = params;
  const post = await getPostById(postId);

  if (!post) notFound();

  const [, postEntry] = PostAdapter.toPostElement(post);

  return (
    <>
      <Post.Title title={postEntry.title} />
      <Post.Detail date={postEntry.date} categories={postEntry.categories} />
      <Post.Body body={postEntry.body} />
    </>
  );
}

export default PostPage;
