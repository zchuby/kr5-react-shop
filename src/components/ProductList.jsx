// Список карточек + скелетоны загрузки + пустое состояние.

import ProductCard from './ProductCard';

export function ProductSkeleton() {
  return (
    <div className="product-card product-card--skeleton" aria-hidden="true">
      <div className="skeleton skeleton--image" />
      <div className="skeleton skeleton--line" />
      <div className="skeleton skeleton--line skeleton--short" />
      <div className="skeleton skeleton--line" />
    </div>
  );
}

export default function ProductList({ products, categories, loading, emptyNote }) {
  if (loading) {
    return (
      <div className="product-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <ProductSkeleton key={n} />)}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="catalog-empty">
        <h3>Ничего не нашлось</h3>
        <p>{emptyNote || 'По вашему запросу товаров нет. Измените запрос или сбросьте фильтры.'}</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          categoryTitle={categoryTitle(categories, product.category)}
        />
      ))}
    </div>
  );
}

function categoryTitle(categories, id) {
  const category = categories.find((item) => item.id === id);
  return category ? category.title : id;
}
