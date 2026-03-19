'use client';

import { deletePostAction } from '@/actions/post/delete-psot-action';
import { Dialog } from '@/components/Dialog';
import clsx from 'clsx';
import { Trash2Icon } from 'lucide-react';
import { useState, useTransition } from 'react';
import { toast } from 'react-toastify';

type DeleteAdminPostProps = {
  id: string;
  title: string;
};

export function DeleteAdminPost({ id, title }: DeleteAdminPostProps) {
  const [isPending, startTranstion] = useTransition();
  const [showDialog, setShowDialog] = useState(false);

  function handleClick() {
    setShowDialog(true);
  }

  async function handleConfirm() {
    // if (!confirm('Deseja realmete deletar o post?')) return;

    startTranstion(async () => {
      const result = await deletePostAction(id);

      if (!result.status) {
        toast.error(result.message);
        return;
      }

      setShowDialog(false);
      toast.success('Post apagado com sucesso!');
    });
  }

  return (
    <>
      <button
        aria-label={`apagar o post ${title}`}
        title={`apagar o post ${title}`}
        className={clsx(
          'text-red-600 cursor-pointer transition',
          '[&_svg]:w-4 [&_svg]:h-4',
          'hover:scale-120 hover:text-red-800',
          'disabled:text-gray-600 disabled:cursor-not-allowed',
        )}
        onClick={handleClick}
        disabled={isPending}
      >
        <Trash2Icon />
      </button>
      {showDialog && (
        <Dialog
          title='Deseja realmente deletar o post?'
          content={`Deseja realmente deletar o post ${title}`}
          isVisible={showDialog}
          isDisabled={isPending}
          onCancel={() => setShowDialog(false)}
          onConfirm={handleConfirm}
        />
      )}
    </>
  );
}
