import React, { useState } from 'react';

interface HomePageProps {
  title?: string;
}

export const HomePage: React.FC<HomePageProps> = ({ 
  title = 'Добро пожаловать на главную страницу' 
}) => {
  const [count, setCount] = useState<number>(0);

  return (
    <main className="class1">
      <section className="class2">
        <h1>{title}</h1>
        <p>Это стартовый шаблон вашей главной страницы на React + TypeScript.</p>
        
        <button 
          type="button" 
          onClick={() => setCount((prev) => prev + 1)}
        >
          Нажато раз: {count}
        </button>
      </section>

      <section className="class3">
        <h2>Основные разделы</h2>
        <ul>
          <li>Быстрая навигация</li>
          <li>Адаптивная верстка</li>
          <li>Строгая типизация</li>
        </ul>
      </section>
    </main>
  );
};

export default HomePage;
