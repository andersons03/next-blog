'use server';

import { asyncDelay } from '@/helpers/async-delay';
import { deletePostAdmin } from '@/lib/posts/queries/admin';
import { postRepository } from '@/repositories/posts';
import { revalidateTag } from 'next/cache';

export async function deletePostAction(id: string) {
  await asyncDelay(1000);

  if (!id || typeof id !== 'string') {
    return {
      status: false,
      message: 'Dados inálidos',
    };
  }

  const findedPost = await postRepository.findById(id).catch(() => undefined);

  if (findedPost == undefined) {
    return {
      status: false,
      message: 'Post não encontrado.',
    };
  }

  const result = await deletePostAdmin(id).catch(() => undefined);

  if (result === undefined) {
    return {
      status: false,
      message: 'Erro ao deletar o post',
    };
  }

  console.log(result);
  // console.log('clicado: ' + id);

  revalidateTag('postsAdmin');

  return {
    status: true,
    message: 'Post deletado com sucesso!',
  };
}
