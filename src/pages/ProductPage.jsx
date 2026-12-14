// Страница товара по параметру маршрута /catalog/:productId.

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById, getBookings, CATEGORIES } from '../api/productsApi';
import AvailabilityCalendar from '../components/AvailabilityCalendar';
import { formatPrice } from '../utils/productUtils';
import { useCart } from '../store/CartContext';
import { ProductSkeleton } from '../components/ProductList';

export default function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart, favorites, toggleFavorite } = useCart();

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);
    setProduct(null);

    Promise.all([getProductById(productId), getBookings().catch(() => [])])
      .then(([data, schedule]) => {
        if (!cancelled) {
          setProduct(data);
          setBookings(schedule);
        }
      })
      .catch((loadError) => {
        if (!cancelled) {
          setError(loadError.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [productId]);

  if (loading) {
    return (
      <main className="page">
        <div className="product-page product-page--skeleton">
          <div className="skeleton skeleton--image" />
          <div>
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line skeleton--short" />
            <div className="skeleton skeleton--line" />
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <div className="state state--error" role="alert">
          <p>{error}</p>
        </div>
        <Link className="product-back" to="/catalog">← Назад в каталог</Link>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="page">
        <div className="state">
          <h1>Товар не найден</h1>
          <p>Зала с номером {productId} не существует — возможно, он был удалён.</p>
          <Link className="button" to="/catalog">Вернуться в каталог</Link>
        </div>
      </main>
    );
  }

  const category = CATEGORIES.find((item) => item.id === product.category);
  const isFavorite = favorites.includes(product.id);

  return (
    <main className="page">
      <Link className="product-back" to="/catalog">← Назад в каталог</Link>

      <div className="product-page">
        <img className="product-page__image" src={import.meta.env.BASE_URL + product.image} alt={product.title} width="640" height="427" />

        <div className="product-page__info">
          <p className="product-card__category">{category ? category.title : product.category}</p>
          <h1>{product.title}</h1>
          <p className="product-page__price">{formatPrice(product.price)}/час</p>

          <p className={product.isAvailable ? 'product-card__status product-card__status--in' : 'product-card__status'}>
            {product.isAvailable ? 'Свободен' : 'Занят'} · рейтинг {product.rating} · {product.area} м²
          </p>

          <p>{product.description}</p>

          <table className="specs">
            <caption>Характеристики</caption>
            <tbody>
              <tr><th scope="row">Площадь</th><td>{product.area} м²</td></tr>
              <tr><th scope="row">Локация</th><td>{category ? category.title : product.category}</td></tr>
              <tr><th scope="row">Рейтинг</th><td>{product.rating}</td></tr>
              <tr><th scope="row">Статус</th><td>{product.isAvailable ? 'свободен' : 'занят'}</td></tr>
              <tr><th scope="row">Минимальный заказ</th><td>1 час</td></tr>
            </tbody>
          </table>

          <div className="product-card__actions">
            <button
              type="button"
              className="button"
              disabled={!product.isAvailable}
              onClick={() => addToCart(product.id)}
            >
              Добавить в корзину
            </button>
            <Link className="button button--secondary" to="/order">Оставить заявку</Link>
            <button
              type="button"
              className="button button--secondary"
              aria-pressed={isFavorite}
              onClick={() => toggleFavorite(product.id)}
            >
              {isFavorite ? '★ В избранном' : '☆ В избранное'}
            </button>
          </div>
        </div>
      </div>

      {product.isAvailable ? (
        <AvailabilityCalendar product={product} bookings={bookings} />
      ) : (
        <section className="section">
          <h2>Календарь занятости</h2>
          <p className="page-lead">Зал временно недоступен для бронирования.</p>
        </section>
      )}
    </main>
  );
}
