// Подвал: адрес, контакты, время работы.

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="footer-col footer-col--brand">
          <p className="footer-brand">
            <img className="logo-icon logo-icon--footer" src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" width="28" height="28" />DECOTA
          </p>
          <p className="footer-tagline">Женская одежда из приятных материалов. Кардиганы, свитеры, платья и топы.</p>
        </div>

        <div className="footer-col">
          <h2 className="footer-title">Каталог</h2>
          <ul className="footer-links">
            <li><Link to="/catalog">Все товары</Link></li>
            <li><Link to={{ pathname: '/catalog', search: '?category=cardigans' }}>Кардиганы</Link></li>
            <li><Link to={{ pathname: '/catalog', search: '?category=dresses' }}>Платья</Link></li>
            <li><Link to={{ pathname: '/catalog', search: '?category=tops' }}>Топы и корсеты</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h2 className="footer-title">Контакты</h2>
          <address className="footer-address">
            Москва, Нижний Кисельный пер., 5<br />шоурум DECOTA, 2 этаж
          </address>
          <ul className="footer-links">
            <li><a href="tel:+74951234567">+7 (495) 123-45-67</a></li>
            <li><a href="mailto:hello@decota.example">hello@decota.example</a></li>
            <li><a href="#" rel="nofollow">Telegram @decota_shop</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h2 className="footer-title">Время работы</h2>
          <ul className="footer-worktime">
            <li><span>Пн — Пт</span><b>10:00 — 21:00</b></li>
            <li><span>Суббота</span><b>10:00 — 20:00</b></li>
            <li><span>Воскресенье</span><b>11:00 — 19:00</b></li>
          </ul>
          <p className="footer-note">Онлайн-заказы — круглосуточно</p>
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>
          <img className="logo-icon logo-icon--small" src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" width="18" height="18" />
          &copy; 2026 — DECOTA. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
