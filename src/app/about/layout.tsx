import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre nóses',
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      <section className='p-10 my-3 bg-fuchsia-900 text-white'>
        Banner CTA
      </section>
    </>
  );
}
