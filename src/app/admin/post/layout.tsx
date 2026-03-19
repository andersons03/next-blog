import { MenuAdmin } from '@/components/Admin/MenuAdmin';

export default async function AdminPostLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <MenuAdmin />
      {children}
    </>
  );
}
