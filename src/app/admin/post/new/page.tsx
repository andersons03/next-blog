import { Button } from '@/components/Button';
import { BugIcon } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AdminNewPostPage() {
  return (
    <div>
      <h1>AdminNewPostPage</h1>
      <div className='flex gap-1 items-center py-2 flex-wrap'>
        <Button variant='default' size='sm'>
          <BugIcon /> Confirmar
        </Button>
        <Button variant='danger' size='md'>
          <BugIcon /> Confirmar
        </Button>
        <Button variant='ghost' size='lg'>
          <BugIcon /> Confirmar
        </Button>
      </div>
      <div className='flex gap-1 items-center py-2 flex-wrap'>
        <Button variant='default' size='sm' disabled>
          <BugIcon /> Confirmar
        </Button>
        <Button variant='danger' size='md' disabled>
          <BugIcon /> Confirmar
        </Button>
        <Button variant='ghost' size='lg' disabled>
          <BugIcon /> Confirmar
        </Button>
        <Button variant='ghost' size='lg' className='w-full'>
          <BugIcon /> Confirmar
        </Button>
      </div>
    </div>
  );
}
