// Подвал приложения.

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__copyright">&copy; 2026 Фотостудия «Ракурс» — учебный проект.</p>
        <ul className="site-footer__links">
          <li><Link to="/catalog">Каталог</Link></li>
          <li><Link to="/order">Заявка</Link></li>
          <li><Link to="/cart">Корзина</Link></li>
        </ul>
        <p className="site-footer__note">КР №5 · React + Vite · Чубий Зоя Витальевна, ЭФБО-07-25</p>
      </div>
    </footer>
  );
}
