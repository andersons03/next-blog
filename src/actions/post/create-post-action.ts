'use server';

import { PublicPost } from '@/dto/post/dto';

type createPostAction = {
  formState: PublicPost;
  errors: string[];
};

export async function createPostAction(
  prevState: createPostAction,
  formData: FormData,
): Promise<createPostAction> {
  console.dir('action', typeof formData);

  if (!(formData instanceof FormData)) {
    return {
      formState: prevState.formState,
      errors: ['Dados invalidos'],
    };
  }

  const formDataToObjt = Object.fromEntries(formData.entries());

  console.log('formDataToObjt: ', formDataToObjt);

  const title = formData.get('title')?.toString() || '';

  return {
    formState: { ...prevState.formState, title },
    errors: [],
  };
}
