import { MenuAdmin } from '@/components/Admin/MenuAdmin';
import { requireLoginSessionOrRedirection } from '@/lib/login/manage-login';

export default async function AdminPostLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireLoginSessionOrRedirection();

  return (
    <>
      <MenuAdmin />
      {children}
    </>
  );
}
