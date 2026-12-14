// Шапка: слева бренд и меню, справа иконки — тема, избранное, корзина, профиль.
// На мобильных меню сворачивается в бургер.

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import { useTheme } from '../store/ThemeContext';
import { useUser } from '../store/UserContext';
import { useCompare } from '../store/CompareContext';

const links = [
  { to: '/', title: 'Главная', end: true },
  { to: '/catalog', title: 'Каталог' },
  { to: '/about', title: 'О нас' },
  { to: '/blog', title: 'Блог' },
  { to: '/contacts', title: 'Контакты' },
  { to: '/profile', title: 'Кабинет' }
];

export default function Header() {
  const { count, favorites } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { user } = useUser();
  const { list: compareList, openCompare } = useCompare();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__logo">
          <img className="logo-icon" src={import.meta.env.BASE_URL + 'favicon.svg'} alt="Логотип DECOTA" width="28" height="28" />DECOTA
        </Link>

        <nav id="site-nav" aria-label="Основная навигация" className={menuOpen ? 'site-nav--open' : undefined}>
          <ul className="site-nav">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'}
                >
                  {link.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__tools">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            aria-pressed={theme === 'dark'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <Link
            to="/catalog?favorites=1"
            className="header-favorites"
            title="Перейти в избранное"
            aria-label={`Избранное: ${favorites.length} товаров`}
          >
            ★{favorites.length > 0 ? <span className="favorites-badge">{favorites.length}</span> : null}
          </Link>
          <Link to="/cart" className="header-cart" title="Корзина" aria-label={`Корзина: ${count} товаров`}>
            🛒{count > 0 ? <span className="favorites-badge">{count}</span> : null}
          </Link>
          <button
            type="button"
            className="header-cart header-cart--compare"
            title="Сравнение"
            aria-label={`Сравнение: ${compareList.length} товаров`}
            aria-haspopup="dialog"
            onClick={openCompare}
          >
            ⇄{compareList.length > 0 ? <span className="favorites-badge">{compareList.length}</span> : null}
          </button>
          <Link to="/profile" className="header-user" title="Личный кабинет">
            {user ? user.name.split(' ')[0] : 'Войти'}
          </Link>
          <button
            type="button"
            className="site-header__toggle"
            aria-label="Меню"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="visually-hidden">Меню</span>
          </button>
        </div>
      </div>
    </header>
  );
}
