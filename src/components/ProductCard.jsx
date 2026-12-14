// Карточка товара каталога DECOTA.

import { useState } from 'react';
import { Link } from 'react-router-dom';
import SizeModal from './SizeModal';
import { useCart } from '../store/CartContext';
import { useCompare } from '../store/CompareContext';
import { useNotify } from '../store/NotifyContext';
import { formatPrice } from '../utils/productUtils';

export default function ProductCard({ product, categoryTitle }) {
  const { addToCart, favorites, toggleFavorite } = useCart();
  const { list: compareList, toggle: toggleCompare } = useCompare();
  const notify = useNotify();
  const isFavorite = favorites.includes(product.id);
  const inCompare = compareList.includes(product.id);
  const [sizePicker, setSizePicker] = useState(null); // продукт, для которого выбираем размер

  return (
    <article className="product-card">
      {/* Вся карточка кликабельна: оверлей-ссылка, кнопки — выше по z-index */}
      <Link className="product-card__overlay" to={'/catalog/' + product.id}>
        <span className="visually-hidden">Открыть страницу товара {product.title}</span>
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
        alt={product.title + ' — ' + product.vendor}
        width="516"
        height="688"
        loading="lazy"
        decoding="async"
      />

      {product.oldPrice > product.price ? (
        <span className="product-card__badge">
          −{Math.round((1 - product.price / product.oldPrice) * 100)}%
        </span>
      ) : null}

      <p className="product-card__category">{categoryTitle} · арт. {product.vendor}</p>
      <h3 className="product-card__title">{product.title}</h3>

      <p className="product-card__price">
        {formatPrice(product.price)}
        {product.oldPrice > product.price ? (
          <span className="product-card__old-price"> {formatPrice(product.oldPrice)}</span>
        ) : null}
      </p>

      <p className={product.isAvailable ? 'product-card__status' : 'product-card__status product-card__status--busy'}>
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </p>

      <div className="product-card__actions">
        <button
          type="button"
          className="button"
          disabled={!product.isAvailable}
          onClick={() => setSizePicker(product)}
        >
          В корзину
        </button>
        <button
          type="button"
          className={inCompare ? 'product-card__compare product-card__compare--active' : 'product-card__compare'}
          aria-label={inCompare ? 'Убрать из сравнения' : 'Добавить к сравнению'}
          aria-pressed={inCompare}
          onClick={() => toggleCompare(product.id)}
        >
          {inCompare ? '✓' : '⇄'}
        </button>
      </div>

      <SizeModal
        product={sizePicker}
        onClose={() => setSizePicker(null)}
        onConfirm={(id, size) => {
          addToCart(id, size);
          notify.success('В корзину', product.title);
        }}
      />
    </article>
  );
}
