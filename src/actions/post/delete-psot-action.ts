'use server';

import { asyncDelay } from '@/helpers/async-delay';

export async function deletePostAction(id: string) {
  await asyncDelay(1000);
  console.log('clicado: ' + id);

  return id;
}
