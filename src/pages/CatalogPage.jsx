// Каталог: загрузка данных, поиск, фильтрация, сортировка, избранное.

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, CATEGORIES } from '../api/productsApi';
import ProductList from '../components/ProductList';
import CatalogControls from '../components/CatalogControls';
import { useCart } from '../store/CartContext';
import { filterByQuery, filterByCategory, sortProducts } from '../utils/productUtils';
import Marquee from '../components/Marquee';

export default function CatalogPage() {
  // Заголовок вкладки, как у отдельных страниц КР-4.
  useEffect(() => {
    document.title = 'Каталог — DECOTA';
  }, []);

  const [searchParams] = useSearchParams();
  const { favorites } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [controls, setControls] = useState(() => ({
    query: '',
    category: searchParams.get('category') || 'all',
    sort: 'default',
    favoritesOnly: false
  }));

  // Параметры из ссылок: ?category=... (с главной) и ?favorites=1 (из шапки).
  useEffect(() => {
    const fromUrl = searchParams.get('category');
    const favorites = searchParams.get('favorites');
    setControls((prev) => ({
      ...prev,
      category: fromUrl || prev.category,
      favoritesOnly: favorites === '1' ? true : prev.favoritesOnly
    }));
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getProducts();
        if (!cancelled) {
          setProducts(data);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  const visible = useMemo(() => {
    let filtered = filterByCategory(filterByQuery(products, controls.query), controls.category);
    if (controls.favoritesOnly) {
      filtered = filtered.filter((product) => favorites.includes(product.id));
    }
    return sortProducts(filtered, controls.sort);
  }, [products, controls, favorites]);

  return (
    <main className="page">
      <Marquee />
      <h1>Каталог</h1>
      <p className="page-lead">Женская одежда DECOTA. Цены — с учётом скидки.</p>

      <CatalogControls
        controls={controls}
        onChange={(patch) => setControls((prev) => ({ ...prev, ...patch }))}
      />

      {error ? (
        <div className="state state--error" role="alert">
          <p>{error}</p>
          <button type="button" className="button" onClick={() => setProducts([...products])}>
            Попробовать снова
          </button>
        </div>
      ) : (
        <>
          <p className="catalog-count" role="status" aria-live="polite">
            {loading
              ? 'Загружаем каталог…'
              : (controls.favoritesOnly ? 'В избранном: ' : 'Найдено моделей: ') + visible.length}
          </p>
          <ProductList
            products={visible}
            categories={CATEGORIES}
            loading={loading}
            emptyNote={controls.favoritesOnly ? 'В избранном пока пусто — жмите ★ на карточках.' : undefined}
          />
        </>
      )}
    </main>
  );
}
