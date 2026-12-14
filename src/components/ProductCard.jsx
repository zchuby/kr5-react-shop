// Карточка товара каталога.

import { Link } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import { formatPrice, isHallFreeAt, busyRangeAt } from '../utils/productUtils';

export default function ProductCard({ product, categoryTitle, bookings, slot }) {
  const { addToCart, favorites, toggleFavorite } = useCart();
  const isFavorite = favorites.includes(product.id);

  return (
    <article className="product-card">
      {/* Вся карточка кликабельна: оверлей-ссылка поверх, а кнопки — выше по z-index */}
      <Link className="product-card__overlay" to={'/catalog/' + product.id}>
        <span className="visually-hidden">Открыть страницу зала {product.title}</span>
      </Link>

      <button
        type="button"
        className={isFavorite ? 'product-card__favorite product-card__favorite--active' : 'product-card__favorite'}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        onClick={() => toggleFavorite(product.id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <img
        className="product-card__image"
        src={import.meta.env.BASE_URL + product.thumb}
        alt={product.title}
        width="480"
        height="320"
        loading="lazy"
      />

      <p className="product-card__category">{categoryTitle}</p>
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__description">{product.area} м² · {product.description}</p>
      <p className="product-card__price">{formatPrice(product.price)}/час</p>

      {slot ? <Availability product={product} bookings={bookings} slot={slot} /> : null}

      <p className={product.isAvailable ? 'product-card__status product-card__status--in' : 'product-card__status'}>
        {product.isAvailable ? 'Свободен' : 'Занят'} · рейтинг {product.rating}
      </p>

      <div className="product-card__actions">
        <Link className="product-card__link" to={'/catalog/' + product.id}>Подробнее</Link>
        <button
          type="button"
          className="button button--secondary"
          disabled={!product.isAvailable || (slot ? !isHallFreeAt(product, bookings, slot.date, slot.time) : false)}
          onClick={() => addToCart(product.id)}
        >
          В корзину
        </button>
      </div>
    </article>
  );
}

// Подпись доступности зала в выбранный слот.
function Availability({ product, bookings, slot }) {
  const busy = busyRangeAt(product, bookings, slot.date, slot.time);

  if (!product.isAvailable) {
    return null;
  }

  if (busy) {
    return (
      <p className="product-card__status product-card__status--busy">
        Занят {slot.date} с {busy.from} до {busy.to}
      </p>
    );
  }

  return (
    <p className="product-card__status product-card__status--in">
      Свободен {slot.date} в {slot.time}
    </p>
  );
}
