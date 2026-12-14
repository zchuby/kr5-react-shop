// Главная страница SPA.

import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <h1>Фотостудия «Ракурс»</h1>
        <p>
          SPA-версия каталога залов: 11 залов в трёх локациях Москвы — от компактного
          «Мини» до просторного «Балдежа». Поиск, фильтры и бронирование работают
          как в настоящем приложении.
        </p>
        <div className="hero__actions">
          <Link className="button" to="/catalog">Смотреть каталог</Link>
          <Link className="button button--secondary" to="/order">Оставить заявку</Link>
        </div>
      </section>

      <section className="section">
        <h2>Почему выбирают нас</h2>
        <ul className="features">
          <li>залы с циклорамой, блэкаутом и большими окнами;</li>
          <li>профессиональный свет Profoto в комплекте;</li>
          <li>гримёрные места и прокат реквизита;</li>
          <li>аренда от 1 часа, круглосуточный доступ на двух локациях.</li>
        </ul>
      </section>
    </main>
  );
}
