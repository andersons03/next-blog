import { InputText } from '@/components/InputText';

export const dynamic = 'force-dynamic';

export default function AdminNewPostPage() {
  return (
    <div>
      <h1>AdminNewPostPage</h1>
      <div className='flex flex-col gap-2'>
        <InputText labelText='Nome' placeholder='Digite o seu nome' />
        <InputText labelText='Sobrenome' placeholder='Digite o seu sobrenome' />
        <InputText placeholder='Desativado' disabled />
        <InputText placeholder='Readonly' readOnly />
      </div>
    </div>
  );
}
