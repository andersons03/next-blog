import type { Metadata } from 'next';
import Container from '@/components/Container';
import { Header } from '@/components/Header';
import './globals.css';
import { Footer } from '@/components/Footer';
import { ToastifyContainer } from '@/components/ToastifyContainer';

export const metadata: Metadata = {
  title: {
    template: '%s | Blog',
    default: 'Blog - Criado no Next.js',
  },
  description: 'Blog criado no Next.js',
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='pt-br'>
      <body>
        <Container>
          <Header />
          {children}
          <Footer />
        </Container>
        <ToastifyContainer />
      </body>
    </html>
  );
}
