'use server';

import { makePartialPublicPost, PublicPost } from '@/dto/post/dto';
import { getZodIssueErrorMessages } from '@/helpers/get-zoad-error-messages';
import { PostCreateSchema } from '@/lib/posts/validation';
import { PostModel } from '@/models/post/post-model';

type createPostAction = {
  formState: PublicPost;
  errors: string[];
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
    id: Date.now().toString(),
    slug: Math.random().toString(36),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return {
    formState: newPost,
    errors: [],
  };
}
