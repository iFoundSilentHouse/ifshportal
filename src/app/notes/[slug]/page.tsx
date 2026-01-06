import FirstLevelText from '@/components/firstleveltext';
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
    <article className="first-level-text">
      <FirstLevelText>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">{post.title}</h1>
        {post.text.split('\\n').map((s: string, i: number) => (<p key={i}>{s}</p>))}
      </FirstLevelText>
    </article>
  );
}