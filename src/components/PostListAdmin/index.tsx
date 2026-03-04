export const dynamic = 'force-dynamic';

import { findAllPostAdmin } from '@/lib/posts/queries/admin';
import clsx from 'clsx';
import { Trash2Icon } from 'lucide-react';
import Link from 'next/link';

export default async function PostsListAdmin() {
  const posts = await findAllPostAdmin();

  return (
    <div className='mb-16'>
      {posts.map(post => {
        return (
          <div
            className={clsx(
              'py-2 px-2',
              !post.published && 'bg-slate-300',
              'flex gap-2 items-center justify-between',
            )}
            key={post.id}
          >
            <Link href={`/admin/post/${post.id}`}>{post.title}</Link>
            {!post.published && (
              <span className='text-xs text-slate-600 italic'>
                (Não publicado)
              </span>
            )}

            <button
              aria-label={`apagar o post ${post.title}`}
              title={`apagar o post ${post.title}`}
              className={clsx(
                'text-red-600 cursor-pointer transition',
                '[&_svg]:w-4 [&_svg]:h-4',
                'hover:scale-120 hover:text-red-800',
              )}
            >
              <Trash2Icon />
            </button>
          </div>
        );
      })}
    </div>
  );
}
