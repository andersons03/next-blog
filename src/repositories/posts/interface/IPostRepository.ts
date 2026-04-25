import { PostModel } from '@/models/post/post-model';

export interface IPostRepository {
  findAllPublic(): Promise<PostModel[]>;
  findBySlugPublic(slug: string): Promise<PostModel>;
  findAll(): Promise<PostModel[]>;
  findById(postId: string): Promise<PostModel>;

  //Mutation
  create(post: PostModel): Promise<PostModel>;
  // deleteById(postId: string): Promise<{ deletedPost: string }[]>;
  delete(postId: string): Promise<PostModel>;
  update(
    id: string,
    newPostData: Omit<PostModel, 'id' | 'slug' | 'createdAt'>,
  ): Promise<PostModel>;
}
