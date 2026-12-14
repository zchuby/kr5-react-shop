// Главная страница магазина DECOTA.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, CATEGORIES } from '../api/productsApi';
import { formatPrice } from '../utils/productUtils';
import Marquee from '../components/Marquee';

export default function HomePage() {
  const [hits, setHits] = useState([]);

  useEffect(() => {
    getProducts().then((data) => setHits(data.slice(0, 4))).catch(() => setHits([]));
  }, []);

  return (
    <main className="page">
      <Marquee />
      <section className="hero">
        <p className="hero__kicker">Новая коллекция FW 26/27</p>
        <h1>Одежда, в которой хочется остаться</h1>
        <p className="hero__text">
          DECOTA — женская одежда из приятных материалов: пушистые кардиганы,
          тёплые свитеры, платья и топы. Размеры XS–L, доставка по всей России.
        </p>
        <div className="hero__actions">
          <Link className="button" to="/catalog">Смотреть каталог</Link>
          <Link className="button button--secondary" to="/profile">Личный кабинет</Link>
        </div>
      </section>

      <section className="section">
        <h2>Категории</h2>
        <ul className="category-tiles">
          {CATEGORIES.map((item) => (
            <li key={item.id}>
              <Link to={'/catalog?category=' + item.id}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Хиты продаж</h2>
        {hits.length === 0 ? (
          <p className="page-lead">Загружаем подборку…</p>
        ) : (
          <div className="product-grid">
            {hits.map((product) => (
              <article className="product-card" key={product.id}>
                <Link className="product-card__overlay" to={'/catalog/' + product.id}>
                  <span className="visually-hidden">Открыть {product.title}</span>
                </Link>
                <img
                  className="product-card__image"
                  src={import.meta.env.BASE_URL + product.thumb}
                  alt={product.title}
                  width="516"
                  height="688"
                  loading="lazy"
                />
                <p className="product-card__category">{product.vendor}</p>
                <h3 className="product-card__title">{product.title}</h3>
                <p className="product-card__price">{formatPrice(product.price)}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section section--muted about">
        <div className="about__text">
          <h2>О бренде DECOTA</h2>
          <p>
            Мы шьём базовые и акцентные вещи, которые легко сочетаются между собой.
            Каждая модель доступна в базовых цветах — от молочного до шоколадного.
          </p>
          <Link className="button" to="/catalog">Перейти к покупкам</Link>
        </div>
        <div className="about__cards">
          <div className="stat"><b>12</b><span>моделей в каталоге</span></div>
          <div className="stat"><b>7</b><span>категорий одежды</span></div>
          <div className="stat"><b>1–3</b><span>дня доставка</span></div>
        </div>
      </section>
    </main>
  );
}
