'use client';

import clsx from 'clsx';

type DialogProps = {
  isVisible?: boolean;
  title: string;
  content: React.ReactNode;
};

export function Dialog({ title, content, isVisible = false }: DialogProps) {
  if (!isVisible) return null;

  return (
    <div
      className={clsx(
        'fixed z-50 inset-0 bg-black/50 backdrop-blur-xs',
        'flex items-center justify-center',
      )}
    >
      <div
        className={clsx(
          'bg-slate-100 p-6 rounded-lg max-w-2xl mx-6',
          'flex flex-col gap-6 text-center',
          'shadow-lg shadow-black/30',
        )}
        role='dialog'
        aria-modal={true}
        aria-labelledby='dialog-title'
        aria-describedby='dialog-content'
      >
        <h3 className='text-xl font-extrabold' id='dialog-title'>
          {title}
        </h3>
        <p id='dialog-content'>{content}</p>
        <div className='flex items-center justify-around'>
          <button
            className={clsx(
              'bg-slate-300 hover:bg-slate-400 transition text-slate-950',
              'flex items-center justify-center',
              'py-2 px-4 rounded-lg cursor-pointer',
            )}
            autoFocus
          >
            Cancelar
          </button>
          <button
            className={clsx(
              'bg-blue-500 hover:bg-blue-600 transition text-blue-50',
              'flex items-center justify-center',
              'py-2 px-4 rounded-lg cursor-pointer',
            )}
          >
            Ok
          </button>
        </div>
      </div>
    </div>
  );
}
