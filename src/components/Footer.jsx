// Подвал в стиле КР-3: иконки, TG·VK одной строкой, пин у адреса.

import { Link } from 'react-router-dom';

const Ico = {
  pin: 'M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
  phone: 'M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z',
  at: 'M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.6 0 3.1-.4 4.4-1.1l-1.3-1.6c-1 .5-2 .7-3.1.7-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8c0 1.6-.5 2.7-1.3 2.7-.7 0-1.2-.6-1.2-1.7V7.5h-2v1.1A4 4 0 0 0 12 7.5a4.5 4.5 0 1 0 4.5 4.5c0-.4 0-.7-.1-1 .5.5 1.2.8 2 .8 2 0 3.1-1.7 3.1-4.3C21.5 6 17.3 2 12 2zm0 12.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z',
  tg: 'M21.9 4.6c.3-1.3-.9-2-2-1.6L2.7 9.7c-1.3.5-1.2 1.9-.2 2.3l4.4 1.4 1.7 5.2c.3.9 1.5 1.2 2.2.5l2.5-2.4 4.5 3.3c.8.6 2 .2 2.2-.8l3.9-14.6zM8.5 12.9l9.4-5.9c.4-.3.8.2.5.5l-7.7 7-.3 3-1.9-4.6z',
  vk: 'M13.1 17.6c-5.3 0-8.4-3.7-8.5-9.8h2.7c.1 4.5 2.1 6.4 3.7 6.8V7.8h2.5v3.9c1.6-.2 3.2-1.9 3.8-3.9h2.5c-.4 2.4-2.1 4.1-3.3 4.8 1.2.6 3.1 2.1 3.8 4.9h-2.8c-.6-1.8-2-3.2-4.1-3.4v3.4h-.3z'
};

const Icon = ({ d }) => (
  <svg className="footer-ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d={d} /></svg>
);

const AtIcon = () => (
  <svg className="footer-ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><g transform="translate(3 3) scale(0.75)"><path fill="currentColor" d={Ico.at} /></g></svg>
);

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="footer-col footer-col--brand">
          <p className="footer-brand">
            <img className="logo-icon logo-icon--footer" src={import.meta.env.BASE_URL + 'favicon.svg'} alt="Логотип DECOTA" width="28" height="28" />DECOTA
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
            <Icon d={Ico.pin} /> Москва, Нижний Кисельный пер., 5<br />шоурум DECOTA, 2 этаж
          </address>
          <ul className="footer-links">
            <li><a href="tel:+74951234567"><Icon d={Ico.phone} />+7 (495) 123-45-67</a></li>
            <li><a href="mailto:hello@decota.example"><AtIcon />hello@decota.example</a></li>
            <li className="footer-social-row">
              <a href="#" rel="nofollow"><Icon d={Ico.tg} />Telegram</a>
              <span className="footer-social-row__sep">·</span>
              <a href="#" rel="nofollow"><Icon d={Ico.vk} />ВКонтакте</a>
            </li>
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
        <p>&copy; 2026 — DECOTA. Все права защищены.</p>
      </div>
    </footer>
  );
}
