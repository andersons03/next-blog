import { PostModel } from '@/models/post/post-model';
import { IPostRepository } from '../interface/IPostRepository';
import { drizzleDb } from '@/db/drizzle';
import { logColor } from '@/helpers/log-color';
import { asyncDelay } from '@/helpers/async-delay';
import { SIMULATE_WAIT_IN_MS } from '@/lib/constants';
import { postsTable } from '@/db/drizzle/schema';
import { eq } from 'drizzle-orm';
// import { count, eq } from 'drizzle-orm';

export class DrizzlePostRepository implements IPostRepository {
  async findAllPublic(): Promise<PostModel[]> {
    await asyncDelay(SIMULATE_WAIT_IN_MS, true);
    logColor(Date.now(), 'findAllPublic');
    const result = await drizzleDb.query.posts.findMany({
      where: (posts, { eq }) => eq(posts.published, true),
    });

    return result;
  }

  async findBySlugPublic(slug: string): Promise<PostModel> {
    await asyncDelay(SIMULATE_WAIT_IN_MS, true);
    logColor(Date.now(), 'findBySlugPublic');
    const result = await drizzleDb.query.posts.findFirst({
      where: (posts, { eq, and }) =>
        and(eq(posts.published, true), eq(posts.slug, slug)),
    });

    if (!result) throw new Error('Post não encontrado.');

    return result;
  }

  async findAll(): Promise<PostModel[]> {
    await asyncDelay(SIMULATE_WAIT_IN_MS, true);
    logColor(Date.now(), 'findAll');
    const result = await drizzleDb.query.posts.findMany();

    return result;
  }

  async findById(postId: string): Promise<PostModel> {
    await asyncDelay(SIMULATE_WAIT_IN_MS, true);
    logColor(Date.now(), 'findById');
    const result = await drizzleDb.query.posts.findFirst({
      where: (posts, { eq }) => eq(posts.id, postId),
    });

    if (!result) throw new Error('Post não encontrado.');

    return result;
  }

  // async deleteById(postId: string): Promise<{ deletedPost: string }[]> {
  //   logColor(Date.now(), 'deleteById');

  //   const result = await drizzleDb
  //     .delete(postsTable)
  //     .where(eq(postsTable.id, postId))
  //     .returning({ deletedPost: postsTable.title });

  //   if (result.length <= 0) throw new Error('Post não encontrado.');

  //   return result;
  // }

  async delete(postId: string): Promise<PostModel> {
    const post = await drizzleDb.query.posts.findFirst({
      where: (posts, { eq }) => eq(posts.id, postId),
    });

    if (!post) {
      throw new Error('Post não existe.');
    }

    await drizzleDb.delete(postsTable).where(eq(postsTable.id, postId));

    return post;
  }

  async create(post: PostModel): Promise<PostModel> {
    const postExist = await drizzleDb.query.posts.findFirst({
      where: (posts, { or, eq }) =>
        or(eq(posts.slug, post.slug), eq(posts.id, post.id)),
      columns: { id: true },
    });

    if (!!postExist)
      throw new Error('Post com ID ou slug já existente na base de dados');

    await drizzleDb.insert(postsTable).values(post);
    return post;
  }

  async update(
    id: string,
    newPostData: Omit<PostModel, 'id' | 'slug' | 'createdAt'>,
  ): Promise<PostModel> {
    const oldPost = await drizzleDb.query.posts.findFirst({
      where: (posts, { eq }) => eq(posts.id, id),
    });

    if (!oldPost) {
      throw new Error('Post não existe.');
    }

    const updatedAt = new Date().toISOString();
    const postData = {
      title: newPostData.title,
      excerpt: newPostData.excerpt,
      content: newPostData.content,
      coverImageUrl: newPostData.coverImageUrl,
      published: newPostData.published,
      updatedAt: updatedAt,
      author: newPostData.author,
    };

    await drizzleDb
      .update(postsTable)
      .set(postData)
      .where(eq(postsTable.id, id));

    return { ...oldPost, ...postData };
  }
}
