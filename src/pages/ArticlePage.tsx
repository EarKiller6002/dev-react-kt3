import React from 'react';
import { useParams, Link } from 'react-router-dom';

type ArticleParams = {
  category: string;
  slug: string;
};

export const ArticlePage: React.FC = () => {
  const { category, slug } = useParams<ArticleParams>();

  return (
    <main className="class1">
      <h1>Статья из блога</h1>
      <p>Категория: <strong>{category}</strong></p>
      <p>Идентификатор статьи: <strong>{slug}</strong></p>
      <Link to="/blog">← К списку статей</Link>
    </main>
  );
};

export default ArticlePage;