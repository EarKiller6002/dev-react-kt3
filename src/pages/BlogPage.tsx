import React from 'react';
import { Link } from 'react-router-dom';

export const BlogPage: React.FC = () => {
  const articles = [
    { category: 'react', slug: 'hooks-guide', title: 'Руководство по хукам' },
    { category: 'typescript', slug: 'generics', title: 'Дженерики в TypeScript' },
    { category: 'router', slug: 'private-routes', title: 'Защищённые маршруты' },
  ];

  return (
    <main className="class1">
      <h1>Блог</h1>
      <ul>
        {articles.map((article) => (
          <li key={article.slug}>
            <Link to={`/blog/${article.category}/${article.slug}`}>
              [{article.category}] {article.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default BlogPage;