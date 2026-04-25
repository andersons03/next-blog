'use server';

import { asyncDelay } from '@/helpers/async-delay';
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

  let post;
  try {
    post = await postRepository.delete(id);
  } catch (e: unknown) {
    if (e instanceof Error) {
      return {
        status: false,
        message: `Erro ao deletar o post: ${e.message}`,
      };
    }

    return {
      status: false,
      errors: ['Erro desconhecido'],
    };
  }

  revalidateTag('postsAdmin');
  revalidateTag('posts');
  revalidateTag(`posts-${post.slug}`);

  return {
    status: true,
    message: 'Post deletado com sucesso!',
  };
}
