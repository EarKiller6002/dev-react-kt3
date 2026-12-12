import { NavLink } from 'react-router-dom';

interface NavigationProps {
  isAuthenticated: boolean;
}

function Navigation({ isAuthenticated }: NavigationProps) {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : '')}>
        Главная
      </NavLink>
      <NavLink to="/about" className={({ isActive }) => (isActive ? 'active-link' : '')}>
        О нас
      </NavLink>
      <NavLink to="/blog" className={({ isActive }) => (isActive ? 'active-link' : '')}>
        Блог
      </NavLink>
      <NavLink to="/users/101" className={({ isActive }) => (isActive ? 'active-link' : '')}>
        Пользователи
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active-link' : '')}>
        Профиль
      </NavLink>
      {!isAuthenticated && (
        <NavLink to="/login" className={({ isActive }) => (isActive ? 'active-link' : '')}>
          Вход
        </NavLink>
      )}
    </nav>
  );
}

export default Navigation;