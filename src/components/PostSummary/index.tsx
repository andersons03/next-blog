import PostHeading from '../PostHeading';
import { PostDate } from '../PostDate';

type PostContentProps = {
  titleHeading: 'h2' | 'h3';
  url: string;
  title: string;
  excerpt: string;
  date?: string;
};

const PostSummary = ({
  date = '',
  title,
  titleHeading,
  url,
  excerpt,
}: PostContentProps) => {
  return (
    <div className='flex flex-col gap-4 sm:justify-center'>
      {date && <PostDate dataTime={date} />}

      <PostHeading url={url} as={titleHeading}>
        {title}
      </PostHeading>
      <p>{excerpt}</p>
    </div>
  );
};

export default PostSummary;
