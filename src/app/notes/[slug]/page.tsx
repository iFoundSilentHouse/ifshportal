import { getPostById } from '@/lib/api/notes';
import { notFound } from 'next/navigation';

export default async function Note({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params;
  const postId = Number(slug[0]); // Первый элемент - ID
  
  // Находим пост по ID
  const post = await getPostById(postId);
  
  if (!post) notFound();
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.text}</p>
    </article>
  );
}