'use server';

import {
  makePartialPublicPost,
  makePublicPostFromDb,
  PublicPost,
} from '@/dto/post/dto';
import { getZodIssueErrorMessages } from '@/helpers/get-zoad-error-messages';
import { verifyLoginSession } from '@/lib/login/manage-login';
import { PostUpdateSchema } from '@/lib/posts/validation';
import { postRepository } from '@/repositories/posts';
import { revalidateTag } from 'next/cache';

type updatePostAction = {
  formState: PublicPost;
  errors: string[];
  success?: true;
};

export async function updatePostAction(
  prevState: updatePostAction,
  formData: FormData,
): Promise<updatePostAction> {
  if (!(formData instanceof FormData)) {
    return {
      formState: prevState.formState,
      errors: ['Dados invalidos'],
    };
  }

  const id = formData.get('id')?.toString() || '';

  if (!id || typeof id !== 'string') {
    return {
      formState: prevState.formState,
      errors: ['ID inválido'],
    };
  }

  const formDataToObj = Object.fromEntries(formData.entries());
  const zoadParseObj = PostUpdateSchema.safeParse(formDataToObj);

  const isAuthenticated = await verifyLoginSession();

  if (!isAuthenticated) {
    return {
      formState: makePartialPublicPost(formDataToObj),
      errors: ['Faça login em outra aba antes de salvar.'],
    };
  }

  if (!zoadParseObj.success) {
    const errors = getZodIssueErrorMessages(zoadParseObj.error!.issues);

    return {
      errors: errors,
      formState: makePartialPublicPost(formDataToObj),
    };
  }

  const validPostData = zoadParseObj.data;
  const newPost = {
    ...validPostData,
    updatedAt: new Date().toISOString(),
  };

  let post;

  try {
    post = await postRepository.update(id, newPost);
  } catch (e: unknown) {
    if (e instanceof Error) {
      return {
        formState: makePartialPublicPost(formDataToObj),
        errors: [e.message],
      };
    }

    return {
      formState: makePartialPublicPost(formDataToObj),
      errors: ['Erro desconhecido'],
    };
  }

  revalidateTag('posts');
  revalidateTag('postsAdmin');
  revalidateTag(`post-${post.id}`);

  return {
    formState: makePublicPostFromDb(post),
    errors: [],
    success: true,
  };
}
