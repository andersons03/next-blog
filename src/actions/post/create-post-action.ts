'use server';

import { makePartialPublicPost, PublicPost } from '@/dto/post/dto';
import { getZodIssueErrorMessages } from '@/helpers/get-zoad-error-messages';
import { makeSlugFromText } from '@/helpers/make-slug-from-text';
import { verifyLoginSession } from '@/lib/login/manage-login';
import { PostCreateSchema } from '@/lib/posts/validation';
import { PostModel } from '@/models/post/post-model';
import { postRepository } from '@/repositories/posts';
import { revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';

type createPostAction = {
  formState: PublicPost;
  errors: string[];
  success?: true;
};

export async function createPostAction(
  prevState: createPostAction,
  formData: FormData,
): Promise<createPostAction> {
  if (!(formData instanceof FormData)) {
    return {
      formState: prevState.formState,
      errors: ['Dados invalidos'],
    };
  }

  const formDataToObj = Object.fromEntries(formData.entries());
  const zoadParseObj = PostCreateSchema.safeParse(formDataToObj);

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
  const newPost: PostModel = {
    ...validPostData,
    id: uuidv4(),
    slug: makeSlugFromText(validPostData.title),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  try {
    await postRepository.create(newPost);
  } catch (e: unknown) {
    if (e instanceof Error) {
      return {
        formState: newPost,
        errors: [e.message],
      };
    }

    return {
      formState: newPost,
      errors: ['Erro desconhecido'],
    };
  }

  revalidateTag('posts');
  revalidateTag('postsAdmin');
  redirect(`/admin/post/${newPost.id}?created=1`);

  // return {
  //   formState: newPost,
  //   errors: [],
  // };
}
