'use server';

import { asyncDelay } from '@/helpers/async-delay';
import { createLoginSession, verifyPassword } from '@/lib/login/manage-login';
import { redirect } from 'next/navigation';

type loginActionState = {
  username: string;
  error: string;
};

export async function loginAction(
  prevState: loginActionState,
  formData: FormData,
): Promise<loginActionState> {
  await asyncDelay(3000);

  const allowLogin = Boolean(Number(process.env.ALLOW_LOGIN));

  if (!allowLogin) {
    return {
      username: '',
      error: 'Login não permitido',
    };
  }

  if (!(formData instanceof FormData)) {
    return {
      username: '',
      error: 'Dados inválidos',
    };
  }

  const username = formData.get('username')?.toString().trim() || '';
  const password = formData.get('password')?.toString().trim() || '';

  if (!username || !password) {
    return {
      username: '',
      error: 'Digite o usuario e a senha',
    };
  }

  const isUserNameValid = username === process.env.LOGIN_USER;
  const isPassowrdValid = await verifyPassword(
    password,
    process.env.LOGIN_PASS || '',
  );

  if (!isUserNameValid || !isPassowrdValid) {
    return {
      username,
      error: 'Usuario ou senha invalidos',
    };
  }

  await createLoginSession(username);
  redirect('/admin/post');
}
