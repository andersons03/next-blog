'use server';

export async function deletePostAction(formData: FormData) {
  const title = formData.get('title');
  console.log('clicado: ' + title);
}
