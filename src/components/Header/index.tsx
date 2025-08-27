'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Header = () => {
  const path = usePathname();
  const Tag = path === '/' ? 'h1' : 'span';

  return (
    <header className='text-4xl/normal font-extrabold py-8 sm:text-5xl/normal sm:py-10 md:text-6xl/normal md:py-11 lg:text-7xl/normal lg:py-12'>
      <Tag>
        <Link href='/'>The Blog</Link>
      </Tag>
    </header>
  );
};
