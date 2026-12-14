// Страница товара по параметру маршрута /catalog/:productId.

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById, getProducts, CATEGORIES } from '../api/productsApi';
import { formatPrice } from '../utils/productUtils';
import { useCart } from '../store/CartContext';
import { useCompare } from '../store/CompareContext';
import { useNotify } from '../store/NotifyContext';
import { ProductSkeleton } from '../components/ProductList';

export default function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [size, setSize] = useState('S');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart, favorites, toggleFavorite } = useCart();
  const { list: compareList, toggle: toggleCompare } = useCompare();
  const notify = useNotify();

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);
    setProduct(null);

    getProductById(productId)
      .then((data) => {
        if (cancelled) {
          return;
        }
        setProduct(data);
        if (data) {
          // Похожие товары той же категории (без текущего).
          return getProducts().then((all) => {
            if (!cancelled) {
              setSimilar(all.filter((p) => p.category === data.category && p.id !== data.id).slice(0, 4));
            }
          });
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

  // Заголовок вкладки — название товара, как в КР-4.
  useEffect(() => {
    document.title = product ? product.title + ' — DECOTA' : 'Товар — DECOTA';
  }, [product]);

  if (loading) {
    return (
      <main className="page">
        <div className="product-page product-page--skeleton">
          <div className="skeleton skeleton--image skeleton--tall" />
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
          <p>Модели с номером {productId} не существует — возможно, она была удалена.</p>
          <Link className="button" to="/catalog">Вернуться в каталог</Link>
        </div>
      </main>
    );
  }

  const category = CATEGORIES.find((item) => item.id === product.category);
  const isFavorite = favorites.includes(product.id);
  const inCompare = compareList.includes(product.id);

  return (
    <main className="page">
      <Link className="product-back" to="/catalog">← Назад в каталог</Link>

      <div className="product-page">
        <img
          className="product-page__image"
          src={import.meta.env.BASE_URL + product.image}
          alt={product.title + ' — ' + product.vendor}
          width="516"
          height="688"
        />

        <div className="product-page__info">
          <p className="product-card__category">
            {category ? category.title : product.category} · арт. {product.vendor}
          </p>
          <h1>{product.title}</h1>
          <p className="product-page__price">
            {formatPrice(product.price)}
            {product.oldPrice > product.price ? (
              <span className="product-card__old-price"> {formatPrice(product.oldPrice)}</span>
            ) : null}
          </p>

          <p className={product.isAvailable ? 'product-card__status product-card__status--in' : 'product-card__status--busy product-card__status'}>
            {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          </p>

          <p>{product.description}</p>

          <table className="specs">
            <caption>Характеристики</caption>
            <tbody>
              <tr><th scope="row">Категория</th><td>{category ? category.title : product.category}</td></tr>
              <tr><th scope="row">Артикул</th><td>{product.vendor}</td></tr>
              <tr><th scope="row">Размеры</th><td>{product.sizes.join(', ')}</td></tr>
              <tr><th scope="row">Статус</th><td>{product.isAvailable ? 'в наличии' : 'нет в наличии'}</td></tr>
            </tbody>
          </table>

          <fieldset className="size-picker">
            <legend>Размер</legend>
            {product.sizes.map((s) => (
              <label key={s} className={size === s ? 'size-chip size-chip--active' : 'size-chip'}>
                <input
                  type="radio"
                  name="size"
                  value={s}
                  checked={size === s}
                  onChange={() => setSize(s)}
                />
                <span>{s}</span>
              </label>
            ))}
          </fieldset>

          <div className="product-card__actions">
            <button
              type="button"
              className="button"
              disabled={!product.isAvailable}
              onClick={() => {
                addToCart(product.id, size);
                notify.success('В корзину', product.title);
              }}
            >
              Добавить в корзину
            </button>
            <Link className="button button--secondary" to="/cart">Перейти в корзину</Link>
            <button
              type="button"
              className="button button--secondary"
              aria-pressed={isFavorite}
              onClick={() => toggleFavorite(product.id)}
            >
              {isFavorite ? '★ В избранном' : '☆ В избранное'}
            </button>
            <button
              type="button"
              className={inCompare ? 'button button--secondary product-card__compare--active' : 'button button--secondary'}
              aria-pressed={inCompare}
              onClick={() => toggleCompare(product.id)}
            >
              {inCompare ? '✓ В сравнении' : '⇄ Сравнить'}
            </button>
          </div>
        </div>
      </div>

      {similar.length > 0 ? (
        <section className="section">
          <h2>Похожие модели</h2>
          <div className="product-grid">
            {similar.map((p) => (
              <article className="product-card" key={p.id}>
                <Link className="product-card__overlay" to={'/catalog/' + p.id}>
                  <span className="visually-hidden">Открыть {p.title}</span>
                </Link>
                <img
                  className="product-card__image"
                  src={import.meta.env.BASE_URL + p.thumb}
                  alt={p.title}
                  width="516"
                  height="688"
                  loading="lazy"
                />
                <p className="product-card__title">{p.title}</p>
                <p className="product-card__price">{formatPrice(p.price)}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
