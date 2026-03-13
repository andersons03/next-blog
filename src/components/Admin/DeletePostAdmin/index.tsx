'use client';

import { deletePostAction } from '@/actions/post/delete-psot-action';
import clsx from 'clsx';
import { Trash2Icon } from 'lucide-react';
import { useTransition } from 'react';

type DeleteAdminPostProps = {
  id: string;
  title: string;
};

export function DeleteAdminPost({ id, title }: DeleteAdminPostProps) {
  const [isPending, startTranstion] = useTransition();

  async function handleClick() {
    if (!confirm('Deseja realmete deletar o post?')) return;

    startTranstion(async () => {
      const result = await deletePostAction(id);
      alert('Post clicado: ' + result);
    });
  }

  return (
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
  );
}
