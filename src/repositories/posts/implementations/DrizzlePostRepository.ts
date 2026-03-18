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

  async deleteById(postId: string): Promise<{ deletedPost: string }[]> {
    logColor(Date.now(), 'deleteById');

    const result = await drizzleDb
      .delete(postsTable)
      .where(eq(postsTable.id, postId))
      .returning({ deletedPost: postsTable.title });

    if (result.length <= 0) throw new Error('Post não encontrado.');

    return result;
  }
}
