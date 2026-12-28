
import { notFound } from 'next/navigation';

import { Post, PostAdapter, getPostById } from '@/features/blog';

interface PageProps {
  params: Promise<{
    postId: string;
  }>;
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
