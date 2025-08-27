import Link from 'next/link';

type PostHeadingProps = {
  children: React.ReactNode;
  url: string;
  as?: 'h2' | 'h3';
};

const PostHeading = ({
  children,
  url,
  as: Titulo = 'h2',
}: PostHeadingProps) => {
  const headingMap = {
    h2: 'text-2xl/tight mb-4 font-extrabold sm:text-4xl',
    h3: 'text-lg mb-2 font-extrabold sm:text-xl',
  };
  return (
    <Titulo className={headingMap[Titulo]}>
      <Link href={url}>{children}</Link>
    </Titulo>
  );
};

export default PostHeading;
