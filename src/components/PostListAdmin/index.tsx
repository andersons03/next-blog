export const dynamic = 'force-dynamic';

import { findAllPostAdminCached } from '@/lib/posts/queries/admin';
import clsx from 'clsx';
import Link from 'next/link';
import { DeleteAdminPost } from '../Admin/DeletePostAdmin';
import { ErrorMessage } from '../ErrorMessage';

export default async function PostsListAdmin() {
  const posts = await findAllPostAdminCached();

  if (posts.length <= 0) {
    return (
      <ErrorMessage
        contentTitle='Ei 😕'
        content='Sem post cadastrado, queria tanto ler alguma coisa!'
      />
    );
  }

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

            <DeleteAdminPost id={post.id} title={post.title} />
          </div>
        );
      })}
    </div>
  );
}
