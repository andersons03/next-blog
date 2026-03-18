import { PostModel } from '@/models/post/post-model';

export interface IPostRepository {
  findAllPublic(): Promise<PostModel[]>;
  findBySlugPublic(slug: string): Promise<PostModel>;
  findAll(): Promise<PostModel[]>;
  findById(postId: string): Promise<PostModel>;
  deleteById(postId: string): Promise<{ deletedPost: string }[]>;
}
