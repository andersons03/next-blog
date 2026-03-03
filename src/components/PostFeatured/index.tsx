import PostSummary from '../PostSummary';
import { PostCover } from '../PostCover';
import { findAllPublicPostsCached } from '@/lib/posts/queries/public';

const PostFeatured = async () => {
  const posts = await findAllPublicPostsCached();
  const post = posts[0];

  const slug = post.slug;
  const postLink = `/post/${slug}`;

  return (
    <section className='grid grid-cols-1 gap-8 mb-16 sm:grid-cols-2 group'>
      <PostCover
        linkProps={{ href: postLink }}
        imageProps={{
          src: post.coverImageUrl,
          width: 1200,
          height: 720,
          alt: post.title,
          priority: true,
        }}
      />
      <PostSummary
        title={post.title}
        titleHeading='h2'
        url={postLink}
        excerpt={post.excerpt}
      />
    </section>
  );
};

export default PostFeatured;
