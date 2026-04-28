'use client';

import { uploadImageAction } from '@/actions/upload/upload-image-action';
import { Button } from '@/components/Button';
import { ImageUpIcon } from 'lucide-react';
import { useRef, useState, useTransition } from 'react';
import { toast } from 'react-toastify';

type ImageUploaderProps = {
  disabled?: boolean;
};

export function ImageUploader({ disabled = false }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, startTranstion] = useTransition();
  const [imgUrl, setimgUrl] = useState('');

  function handleChooseFile() {
    if (!fileInputRef.current) return;

    fileInputRef.current.click();
  }

  function handleChange() {
    const uploadMaxSize =
      Number(process.env.NEXT_PUBLIC_IMAGE_UPLOAD_MAX_SIZE) || 921600;
    toast.dismiss();

    if (!fileInputRef.current) return;

    const fileInput = fileInputRef.current;
    const file = fileInput?.files?.[0];

    if (!file) {
      fileInput.value = '';
      setimgUrl('');
      return;
    }

    if (file.size > uploadMaxSize) {
      const readablemaxSize = uploadMaxSize / 1024;
      toast.error(`Tamanho muito grande. Max. ${readablemaxSize}KB`);

      fileInput.value = '';
      setimgUrl('');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    startTranstion(async () => {
      const result = await uploadImageAction(formData);

      // console.log(result);

      if (result.error) {
        toast.error(result.error);
        fileInput.value = '';
        setimgUrl('');
        return;
      }

      setimgUrl(result.url);
      toast.success('Imagem enviada');
    });

    // console.log(formData.get('file'));

    fileInput.value = '';
  }

  return (
    <div className='flex flex-col gap-4 py-4'>
      <Button
        variant='default'
        type='button'
        className='bg-emerald-500 self-start py-4'
        onClick={handleChooseFile}
        disabled={isUploading || disabled}
      >
        <ImageUpIcon />
        Enviar Imagem
      </Button>

      {!!imgUrl && (
        <div>
          <p>
            <b>URL:</b> {imgUrl}
          </p>
          {/* eslint-disable-next-line */}
          <img src={imgUrl} className='max-w-3xs' />
        </div>
      )}

      <input
        className='hidden'
        ref={fileInputRef}
        type='file'
        name='file'
        accept='image/*'
        onChange={handleChange}
        disabled={isUploading || disabled}
      />
    </div>
  );
}
