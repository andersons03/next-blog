'use server';

import { asyncDelay } from '@/helpers/async-delay';

export async function logoutAction() {
  await asyncDelay(3000);
}
