'use server';

import { asyncDelay } from '@/helpers/async-delay';
import { deletePostAdmin } from '@/lib/posts/queries/admin';
import { postRepository } from '@/repositories/posts';
import { revalidateTag } from 'next/cache';

export async function deletePostAction(id: string) {
  await asyncDelay(1000);

  if (!id || typeof id !== 'string') {
    return {
      message: 'Dados inálidos',
    };
  }

  const findedPost = await postRepository.findById(id).catch(() => undefined);

  if (findedPost == undefined) {
    return {
      message: 'Post não encontrado.',
    };
  }

  const result = await deletePostAdmin(id).catch(() => undefined);

  if (result === undefined) {
    return {
      message: 'Erro ao deletar o post',
    };
  }

  console.log(result);
  // console.log('clicado: ' + id);

  revalidateTag('postsAdmin');

  return {
    message: `${findedPost.title} deletado`,
  };
}
