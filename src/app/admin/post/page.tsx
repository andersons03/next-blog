// export const dynamic = 'force-dynamic';

import { Suspense } from 'react';
import PostsListAdmin from '@/components/PostListAdmin';
import SpinLoader from '@/components/SpinLoader';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Post Admin',
};

export default async function AdminPostPage() {
  return (
    <Suspense fallback={<SpinLoader />}>
      <PostsListAdmin />
    </Suspense>
  );
}
