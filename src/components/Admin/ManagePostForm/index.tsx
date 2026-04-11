'use client';

import { Button } from '@/components/Button';
import { InputCheckbox } from '@/components/InputCheckbox';
import { InputText } from '@/components/InputText';
import { MarkdownEditor } from '@/components/MarkdownEditor';
import { useState } from 'react';
import { ImageUploader } from '../ImageUploader';
import { PublicPost } from '@/dto/post/dto';

type ManagePostFormProps = {
  publicPost?: PublicPost;
};

export function ManagePostForm({ publicPost }: ManagePostFormProps) {
  const [contentValue, setContentValue] = useState(publicPost?.content || '');

  return (
    <form action='' className='mt-16 mb-16'>
      <div className='flex flex-col gap-6'>
        <InputText
          labelText='Id'
          name='id'
          placeholder='ID gerado automaticamente'
          type='text'
          defaultValue={publicPost?.id}
          readOnly
        />

        <InputText
          labelText='Slug'
          name='slug'
          placeholder='Slug gerado automaticamente'
          type='text'
          defaultValue={publicPost?.slug}
          readOnly
        />

        <InputText
          labelText='Autor'
          name='author'
          placeholder='Digite o nome do autor'
          type='text'
          defaultValue={publicPost?.author}
        />

        <InputText
          labelText='Titulo'
          name='title'
          placeholder='Digite o título'
          type='text'
          defaultValue={publicPost?.title}
        />

        <InputText
          labelText='Resumo'
          name='excerpt'
          placeholder='Digite o resumo'
          type='text'
          defaultValue={publicPost?.excerpt}
        />

        <MarkdownEditor
          labelText='Conteúdo'
          disabled={false}
          textAreaName='content'
          value={contentValue}
          setValue={setContentValue}
        />

        <ImageUploader />

        <InputText
          labelText='URL da imagem de capa'
          name='coverImageUrl'
          placeholder='Digite a url da imagem'
          type='text'
          defaultValue={publicPost?.coverImageUrl}
        />

        <InputCheckbox
          labelText='Publicar?'
          name='published'
          defaultChecked={publicPost?.published || false}
        />

        <Button variant='default' size='md' type='submit'>
          Eviar
        </Button>
      </div>
    </form>
  );
}
