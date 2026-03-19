import { postRepository } from '@/repositories/posts';
import { unstable_cache } from 'next/cache';
import { notFound } from 'next/navigation';

export const findAllPublicPostsCached = unstable_cache(
  async () => await postRepository.findAllPublic(),
  ['posts'],
  {
    tags: ['posts'],
  },
);

export const findPublicPostBySlugCached = (slug: string) =>
  unstable_cache(
    async () => {
      const post = await postRepository
        .findBySlugPublic(slug)
        .catch(() => undefined);

      if (!post) {
        notFound();
      }

      return post;
    },
    ['posts'],
    {
      tags: [`post-${slug}`],
    },
  );
