import { postRepository } from '@/repositories/posts';
// import { postsTable } from './schema';

(async () => {
  // const post = await drizzleDb.select().from(postsTable);
  // console.log('opções', post);

  const posts = await postRepository.findAll();
  posts.forEach(post => console.log(post.title));

  // console.log(sqliteDatabasePath);
})();
