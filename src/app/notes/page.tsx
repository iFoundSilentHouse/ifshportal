import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

import { fetchImportance, fetchPosts } from '@/lib/api/notes';
import Link from 'next/link';

// interface Post {
//   id: string;
//   title: string;
//   author: string;
//   date: Date;
//   tags: string[];
//   grade: number;
//   text: string;
// }

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u0400-\u04FF\s]/g, '')
    .replace(/\s+/g, '-');
    // .toString()
    // .normalize('NFD')                   // нормализуем unicode
    // .replace(/[\u0300-\u036f]/g, '')    // убираем диакритические знаки
    // .toLowerCase()                      // в нижний регистр
    // .replace(/\s+/g, '-')               // пробелы на дефисы
    // .replace(/[^\w-]+/g, '')            // удаляем не-слова
    // .replace(/--+/g, '-')               // убираем двойные дефисы
    // .replace(/^-+/, '')                 // убираем дефисы в начале
    // .replace(/-+$/, '');                // убираем дефисы в конце
}

export default async function Notes() {
  const posts = await fetchPosts();
  const importanceEnum = (await fetchImportance()).importanceEnum;

  return (
    <div className="flex-grow bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8">
          {posts.map((post) => {
            const urlSlug = generateSlug(post.title)
            
            return(
              <Link
                href={`/notes/${post.id}-${urlSlug}`} 
                key={post.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Заголовок и мета-информация */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                        {importanceEnum[post.grade]}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {format(new Date(post.date), 'dd MMMM yyyy', { locale: ru })}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h2>

                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center mr-3">
                      <span className="text-sm font-medium text-gray-700">
                        {post.author.charAt(0)}
                      </span>
                    </div>
                    <span className="text-gray-700 font-medium">{post.author}</span>
                  </div>

                  {/* Теги */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Текст статьи (превью) */}
                  <p className="text-gray-600 mb-6 line-clamp-3">
                    {post.text}
                  </p>
                </div>
              </Link>
          )})}
        </div>

        {/* Если постов нет */}
        {posts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Пока нет статей
            </h3>
            <p className="text-gray-500">
              Скоро здесь появятся новые материалы
            </p>
          </div>
        )}

      </div>
    </div>
  );
}