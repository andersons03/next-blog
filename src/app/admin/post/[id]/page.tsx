import { use } from 'react';

export const dynamic = 'force-dinamyc';

type AdminPostIdPageParams = {
  params: Promise<{ id: string }>;
};

export default function AdminPostIdPage({ params }: AdminPostIdPageParams) {
  const { id } = use(params);
  return (
    <div>
      <h1>AdminPostIdPage {id}</h1>
    </div>
  );
}
