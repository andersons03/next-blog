import { PostModel } from '@/models/post/post-model';
import { IPostRepository } from '../interface/IPostRepository';
import { resolve } from 'path';
import { readFile } from 'fs/promises';

const ROOT_DIR = process.cwd();
const JSON_POSTS_FILE_PATH = resolve(
  ROOT_DIR,
  'src',
  'db',
  'seed',
  'posts.json',
);

const SIMULATE_WAIT_IN_MS = 0;

export class JsonPostRepository implements IPostRepository {
  private async readFromDisk() {
    const jsonContent = await readFile(JSON_POSTS_FILE_PATH, 'utf-8');
    const parsedJson = JSON.parse(jsonContent);
    const { posts } = parsedJson;
    return await posts;
  }

  private async simulateWait() {
    if (SIMULATE_WAIT_IN_MS <= 0) return;

    await new Promise(resolve => setTimeout(resolve, SIMULATE_WAIT_IN_MS));
  }

  async findAllPublic(): Promise<PostModel[]> {
    await this.simulateWait();
    const allPosts = await this.readFromDisk();
    const posts = await allPosts.filter((post: PostModel) => post.published);
    return posts;
  }

  async findAll(): Promise<PostModel[]> {
    await this.simulateWait();
    const allPosts = await this.readFromDisk();
    return allPosts;
  }

  async findById(postId: string): Promise<PostModel> {
    const posts = await this.findAllPublic();
    const foundPost = posts.find(post => post.id === postId);
    if (!foundPost) {
      throw new Error('Nenhum post encontrado');
    }
    return foundPost;
  }

  async findBySlugPublic(slug: string): Promise<PostModel> {
    const posts = await this.findAllPublic();
    const foundPost = posts.find(post => post.slug === slug);
    if (!foundPost) {
      throw new Error('Nenhum post encontrado');
    }
    return foundPost;
  }

  async delete(postId: string): Promise<PostModel> {
    const post = await this.findById(postId);
    return post;
  }

  async update(
    id: string,
    newPostData: Omit<PostModel, 'id' | 'slug' | 'createdAt'>,
  ): Promise<PostModel> {
    const post = await this.findById(id);
    console.log(newPostData);

    return post;
  }

  async create(post: PostModel): Promise<PostModel> {
    return post;
  }
}
