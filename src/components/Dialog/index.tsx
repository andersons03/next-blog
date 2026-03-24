'use client';

import clsx from 'clsx';
import { Button } from '../Button';

type DialogProps = {
  isVisible?: boolean;
  title: string;
  content: React.ReactNode;
  isDisabled: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function Dialog({
  title,
  content,
  isDisabled,
  onCancel,
  onConfirm,
  isVisible = false,
}: DialogProps) {
  if (!isVisible) return null;

  return (
    <div
      className={clsx(
        'fixed z-50 inset-0 bg-black/50 backdrop-blur-xs',
        'flex items-center justify-center',
      )}
      onClick={onCancel}
    >
      <div
        className={clsx(
          'bg-slate-100 p-6 rounded-lg max-w-2xl mx-6 min-w-2xs',
          'flex flex-col gap-6 text-center',
          'shadow-lg shadow-black/30',
        )}
        role='dialog'
        aria-modal={true}
        aria-labelledby='dialog-title'
        aria-describedby='dialog-content'
        onClick={event => event.stopPropagation()}
      >
        <h3 className='text-xl font-extrabold' id='dialog-title'>
          {title}
        </h3>
        <p id='dialog-content'>{content}</p>
        <div className='flex items-center justify-around'>
          <Button
            variant='ghost'
            autoFocus
            disabled={isDisabled}
            onClick={onCancel}
          >
            Cancelar
          </Button>
          <Button variant='default' disabled={isDisabled} onClick={onConfirm}>
            Ok
          </Button>
        </div>
      </div>
    </div>
  );
}
