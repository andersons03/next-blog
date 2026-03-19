import { postRepository } from '@/repositories/posts';
import { unstable_cache } from 'next/cache';

export const findPostbyIdAdminCached = (id: string) =>
  unstable_cache(
    async () => {
      return postRepository.findById(id);
    },
    ['postAdmin'],
    {
      tags: [`postAdmin-${id}`],
    },
  );

export const findAllPostAdminCached = unstable_cache(
  async () => {
    return postRepository.findAll();
  },
  ['postsAdmin'],
  {
    tags: ['postsAdmin'],
  },
);

export const deletePostAdmin = async (id: string) => {
  return postRepository.deleteById(id);
};
