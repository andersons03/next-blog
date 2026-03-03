import { cache } from 'react';
import { postRepository } from '@/repositories/posts';

export const findPostbyIdAdmin = cache(async (id: string) => {
  return postRepository.findById(id);
});

export const findAllPostAdmin = async () => {
  return postRepository.findAll();
};
