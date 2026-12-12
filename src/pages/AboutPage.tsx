import React, { useState } from 'react';

interface AboutPageProps {
  title?: string;
}

export const HomePage: React.FC<HomePageProps> = ({ 
  title = 'О нас' 
}) => {
  const [count, setCount] = useState<number>(0);

  return (
    <main className="class1">
      <section className="class2">
        <h1>{title}</h1>
        <p>Здесь всё сказано о нас.</p>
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
