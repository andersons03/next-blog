import { drizzleDb } from '.';
import { postsTable } from './schema';
import { JsonPostRepository } from '@/repositories/posts/implementations/JsonPostRepository';

(async () => {
  // const post = await drizzleDb.select().from(postsTable);
  // console.log('opções', post);
  // posts.forEach(post => console.log(post.title));
  // console.log(sqliteDatabasePath);

  const jsonRepository = new JsonPostRepository();
  const posts = await jsonRepository.findAll();

  try {
    await drizzleDb.delete(postsTable);
    await drizzleDb.insert(postsTable).values(posts);
    console.log('');
    console.log('Posts salvos na base de dados');
  } catch (e) {
    console.log('');
    console.log('Erro ao popular Banco de dados');
    console.log('');
    console.log(e);
  }
})();
