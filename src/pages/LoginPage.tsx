import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface LoginPageProps {
  onLogin: () => void;
}

interface LocationState {
  from?: {
    pathname: string;
  };
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as LocationState | null;
  const from = state?.from?.pathname || '/profile';

  const handleLogin = () => {
    onLogin();
    navigate(from, { replace: true });
  };

  return (
    <main className="class1">
      <h1>Вход в аккаунт</h1>
      <p>После входа вы будете перенаправлены на: <strong>{from}</strong></p>
      <button type="button" onClick={handleLogin}>
        Войти
      </button>
    </main>
  );
};

export default LoginPage;