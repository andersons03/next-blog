import NotFoundPage from '@/app/not-found';
import { ManagePostForm } from '@/components/Admin/ManagePostForm';
import { makePublicPostFromDb } from '@/dto/post/dto';
import { postRepository } from '@/repositories/posts';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Editar post',
};

type AdminPostIdPageParams = {
  params: Promise<{ id: string }>;
};

export default async function AdminPostIdPage({
  params,
}: AdminPostIdPageParams) {
  const { id } = await params;
  const post = await postRepository.findById(id).catch();

  if (!id) return NotFoundPage();

  const publicPost = makePublicPostFromDb(post);

  return (
    <div className='flex flex-col gap-6'>
      <h1 className='text-xl font-extrabold'>
        Editar post <b>{id}</b>
      </h1>
      <ManagePostForm mode='update' publicPost={publicPost} />
    </div>
  );
}
