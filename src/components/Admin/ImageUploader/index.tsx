'use client';

import { uploadImageAction } from '@/actions/upload/upload-image-action';
import { Button } from '@/components/Button';
import { IMAGE_UPLOAD_MAX_SIZE } from '@/lib/constants';
import { ImageUpIcon } from 'lucide-react';
import { useRef, useTransition } from 'react';
import { toast } from 'react-toastify';

export function ImageUploader() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, startTranstion] = useTransition();

  function handleChooseFile() {
    if (!fileInputRef.current) return;

    fileInputRef.current.click();
  }

  function handleChange() {
    toast.dismiss();

    if (!fileInputRef.current) return;

    const fileInput = fileInputRef.current;
    const file = fileInput?.files?.[0];

    if (!file) return;

    if (file.size > IMAGE_UPLOAD_MAX_SIZE) {
      const readablemaxSize = IMAGE_UPLOAD_MAX_SIZE / 1024;
      toast.error(`Tamanho muito grande. Max. ${readablemaxSize}KB`);

      fileInput.value = '';
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    startTranstion(async () => {
      const result = await uploadImageAction(formData);

      console.log(result);

      if (result.error) {
        toast.error(result.error);
        return;
      }

      toast.success('Foi');
    });

    // console.log(formData.get('file'));

    fileInput.value = '';
  }

  return (
    <div className='flex flex-col gap-2'>
      <Button
        variant='default'
        type='button'
        className='bg-emerald-500 self-start py-4'
        onClick={handleChooseFile}
      >
        <ImageUpIcon />
        Enviar Imagem
      </Button>
      <input
        className='hidden'
        ref={fileInputRef}
        type='file'
        name='file'
        accept='image/*'
        onChange={handleChange}
        disabled={isUploading}
      />
    </div>
  );
}
