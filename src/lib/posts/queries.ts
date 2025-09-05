import { postRepository } from '@/repositories/posts';
import { notFound } from 'next/navigation';
import { cache } from 'react';

export const findAllPublicPostsCached = cache(
  async () => await postRepository.findAllPublic(),
);
export const findbyIdCached = cache(
  async (id: string) => await postRepository.findById(id),
);
export const findBySlugCached = cache(async (slug: string) => {
  // let post = undefined;

  // try {
  //   post = await postRepository.findBySlug(slug);
  // } catch {}

  const post = await postRepository
    .findBySlugPublic(slug)
    .catch(() => undefined);

  if (!post) {
    notFound();
  }

  return post;
});
