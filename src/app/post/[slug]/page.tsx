import { SinglePost } from '@/components/SinglePost';
import SpinLoader from '@/components/SpinLoader';
import { findPublicPostBySlugCached } from '@/lib/posts/queries/public';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

type PostSlugPageProps = {
  params: Promise<{ slug: string }>;
};

// export const dynamic = 'force-static';

export async function generateMetadata({
  params,
}: PostSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const getPost = findPublicPostBySlugCached(slug);

  const post = await getPost();

  if (!post) {
    notFound();
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function PostSlugPage({ params }: PostSlugPageProps) {
  const slug = (await params).slug;

  return (
    <Suspense fallback={<SpinLoader />}>
      <SinglePost slug={slug} />
    </Suspense>
  );
}
