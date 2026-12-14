// Страница каталога: загрузка данных, поиск, фильтрация, сортировка.

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getBookings, CATEGORIES } from '../api/productsApi';
import ProductList from '../components/ProductList';
import CatalogControls from '../components/CatalogControls';
import { filterByQuery, filterByCategory, sortProducts, isHallFreeAt } from '../utils/productUtils';

export default function CatalogPage() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Поисковый запрос можно передать через URL (?query=...), например с главной страницы.
  const [controls, setControls] = useState(() => ({
    query: searchParams.get('query') || '',
    category: 'all',
    sort: 'default',
    date: '',
    time: ''
  }));

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [data, schedule] = await Promise.all([getProducts(), getBookings().catch(() => [])]);
        if (!cancelled) {
          setProducts(data);
          setBookings(schedule);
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

  // Фильтр доступности активен, когда выбраны И дата, И время.
  const availabilityOn = Boolean(controls.date && controls.time);

  const visible = useMemo(() => {
    let filtered = filterByCategory(filterByQuery(products, controls.query), controls.category);
    if (availabilityOn) {
      // Недоступные залы (isAvailable: false) и залы с пересекающейся бронью отсекаются.
      filtered = filtered.filter(
        (product) => product.isAvailable && isHallFreeAt(product, bookings, controls.date, controls.time)
      );
    }
    return sortProducts(filtered, controls.sort);
  }, [products, bookings, controls, availabilityOn]);

  return (
    <main className="page">
      <h1>Каталог залов</h1>
      <p className="page-lead">Цены указаны за час аренды.</p>

      <CatalogControls
        query={controls.query}
        category={controls.category}
        sort={controls.sort}
        date={controls.date}
        time={controls.time}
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
              ? 'Загружаем залы…'
              : availabilityOn
                ? 'Свободны на ' + controls.date + ' в ' + controls.time + ': ' + visible.length
                : 'Найдено залов: ' + visible.length}
          </p>
          <ProductList products={visible} categories={CATEGORIES} loading={loading} bookings={bookings} slot={availabilityOn ? { date: controls.date, time: controls.time } : null} />
        </>
      )}
    </main>
  );
}
