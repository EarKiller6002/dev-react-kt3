import React from 'react';

interface ProfilePageProps {
  onLogout: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onLogout }) => {
  return (
    <main className="class1">
      <h1>Личный кабинет</h1>
      <p>Эта страница защищена и доступна только после авторизации.</p>
      <button type="button" onClick={onLogout}>
        Выйти
      </button>
    </main>
  );
};

export default ProfilePage;