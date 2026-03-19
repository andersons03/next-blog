import { logColor } from '@/helpers/log-color';
import { PostCover } from '../PostCover';
import PostSummary from '../PostSummary';
import { findAllPublicPostsCached } from '@/lib/posts/queries/public';

async function PostsList() {
  const posts = await findAllPublicPostsCached();
  logColor('Home carregada', Date.now());

  if (posts.length <= 1) return null;

  return (
    <section className='grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3'>
      {posts.slice(1).map(post => {
        const postLink = `/post/${post.slug}`;
        return (
          <div className='flex flex-col gap-4 group' key={post.id}>
            <PostCover
              linkProps={{ href: postLink }}
              imageProps={{
                src: post.coverImageUrl,
                width: 1200,
                height: 720,
                alt: post.title,
              }}
            />
            <PostSummary
              date={post.createdAt}
              title={post.title}
              titleHeading='h3'
              url={postLink}
              excerpt={post.excerpt}
            />
          </div>
        );
      })}
    </section>
  );
}

export default PostsList;
