import { JsonPostRepository } from './implementations/JsonPostRepository';
import { IPostRepository } from './interface/IPostRepository';

export const postRepository: IPostRepository = new JsonPostRepository();
