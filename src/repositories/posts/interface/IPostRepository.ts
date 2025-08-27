import { PostModel } from '@/models/post/post-model';

export interface IPostRepository {
  findAllPublic(): Promise<PostModel[]>;
  findAll(): Promise<PostModel[]>;
  findById(postId: string): Promise<PostModel>;
  findBySlug(slug: string): Promise<PostModel>;
}
