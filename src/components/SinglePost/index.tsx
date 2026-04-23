import { findPublicPostBySlugCached } from '@/lib/posts/queries/public';
import Image from 'next/image';
import { PostDate } from '../PostDate';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';
import { notFound } from 'next/navigation';

export const SinglePost = async ({ slug }: { slug: string }) => {
  const getPost = findPublicPostBySlugCached(slug);
  const post = await getPost();

  if (!post) {
    notFound();
  }

  return (
    <article>
      <header className='mb-14'>
        <h1 className='text-3xl/tight mb-6 font-extrabold sm:text-4xl'>
          {post.title}
        </h1>
        <p className='mb-8 text-gray-700'>
          {post.author} | <PostDate dataTime={post.createdAt} />
        </p>

        <p className='mb-8 text-xl'>{post.excerpt}</p>
        <Image
          alt={post.title}
          src={post.coverImageUrl}
          width={1200}
          height={720}
          className='rounded-3xl'
        />
      </header>
      <div className='prose prose-slate w-full max-w-none overflow-hidden prose-a:transition prose-a:text-blue-500 prose-a:hover:text-blue-700 prose-a:no-underline prose-a:hover:underline prose-img:mx-auto lg:prose-lg'>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeSanitize]}
          components={{
            table: ({ node, ...props }) => {
              if (!node?.children) return;
              return (
                <div className='overflow-x-auto'>
                  <table className='w-full min-w-[600]' {...props} />
                </div>
              );
            },
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>
    </article>
  );
};
