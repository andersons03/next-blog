import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

type PostCoverProps = {
  imageProps: React.ComponentProps<typeof Image>;
  linkProps: React.ComponentProps<typeof Link>;
};

export const PostCover = ({ imageProps, linkProps }: PostCoverProps) => {
  return (
    <Link
      {...linkProps}
      className={`w-full h-full overflow-hidden rounded-xl ${linkProps.className}`}
    >
      <Image
        className={`w-full h-full group-hover:scale-105 transition object-cover ${linkProps.className}`}
        {...imageProps}
        alt={imageProps.alt}
      />
    </Link>
  );
};
