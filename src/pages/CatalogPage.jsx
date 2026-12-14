// Страница каталога: загрузка данных, поиск, фильтрация, сортировка.

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, CATEGORIES } from '../api/productsApi';
import ProductList from '../components/ProductList';
import CatalogControls from '../components/CatalogControls';
import { filterByQuery, filterByCategory, sortProducts } from '../utils/productUtils';

export default function CatalogPage() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Поисковый запрос можно передать через URL (?query=...), например с главной страницы.
  const [controls, setControls] = useState(() => ({
    query: searchParams.get('query') || '',
    category: 'all',
    sort: 'default'
  }));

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
    const filtered = filterByCategory(filterByQuery(products, controls.query), controls.category);
    return sortProducts(filtered, controls.sort);
  }, [products, controls]);

  return (
    <main className="page">
      <h1>Каталог залов</h1>
      <p className="page-lead">Цены указаны за час аренды.</p>

      <CatalogControls
        query={controls.query}
        category={controls.category}
        sort={controls.sort}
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
            {loading ? 'Загружаем залы…' : 'Найдено залов: ' + visible.length}
          </p>
          <ProductList products={visible} categories={CATEGORIES} loading={loading} />
        </>
      )}
    </main>
  );
}
