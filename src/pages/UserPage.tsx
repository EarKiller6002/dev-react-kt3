import React from 'react';
import { useParams, Link } from 'react-router-dom';

export const UserPage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();

  return (
    <main className="class1">
      <h1>Карточка пользователя</h1>
      <p>ID пользователя в системе: <strong>{userId}</strong></p>
      <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
        <Link to="/users/101">Пользователь 101</Link>
        <Link to="/users/202">Пользователь 202</Link>
      </div>
    </main>
  );
};

export default UserPage;