// Главная страница SPA.

import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();
    const target = query.trim() ? '/catalog?query=' + encodeURIComponent(query.trim()) : '/catalog';
    navigate(target);
  }

  return (
    <main className="page">
      <section className="hero">
        <h1>Фотостудия «Ракурс»</h1>
        <p>
          SPA-версия каталога залов: 11 залов в трёх локациях Москвы — от компактного
          «Мини» до просторного «Балдежа». Поиск, фильтры и бронирование работают
          как в настоящем приложении.
        </p>
        <form className="hero-search" onSubmit={handleSearch} role="search">
          <label className="field__label" htmlFor="hero-search-input">Поиск по залам</label>
          <div className="hero-search__row">
            <input
              id="hero-search-input"
              type="search"
              value={query}
              placeholder="Например: циклорама или блэкаут"
              onChange={(event) => setQuery(event.target.value)}
            />
            <button className="button" type="submit">Найти</button>
          </div>
        </form>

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
