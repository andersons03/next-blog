import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className='py-8'>
      <p className='text-center'>
        Copyright &copy; {new Date().getFullYear()} -{' '}
        <Link href='/'>The Blog</Link>
      </p>
    </footer>
  );
};
