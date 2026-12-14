// Шапка приложения с навигацией и счётчиком корзины.

import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../store/CartContext';

const links = [
  { to: '/', title: 'Главная', end: true },
  { to: '/catalog', title: 'Каталог' },
  { to: '/cart', title: 'Корзина' },
  { to: '/order', title: 'Заявка' }
];

export default function Header() {
  const { count } = useCart();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__logo">Ракурс</Link>
        <nav aria-label="Основная навигация">
          <ul className="site-nav">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'}
                >
                  {link.title}
                  {link.to === '/cart' && count > 0 ? <span className="cart-badge">{count}</span> : null}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
