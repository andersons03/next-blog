'use client';

import clsx from 'clsx';
import { Trash2Icon } from 'lucide-react';

type DeleteAdminPostProps = {
  id: string;
  title: string;
};

export function DeleteAdminPost({ id, title }: DeleteAdminPostProps) {
  function handleClick() {
    alert('Post: ' + id);
  }

  return (
    <button
      aria-label={`apagar o post ${title}`}
      title={`apagar o post ${title}`}
      className={clsx(
        'text-red-600 cursor-pointer transition',
        '[&_svg]:w-4 [&_svg]:h-4',
        'hover:scale-120 hover:text-red-800',
      )}
      onClick={handleClick}
    >
      <Trash2Icon />
    </button>
  );
}
