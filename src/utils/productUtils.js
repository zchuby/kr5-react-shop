// Утилиты каталога DECOTA (КР №5).

export function filterByQuery(products, query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return products;
  }
  return products.filter(
    (product) =>
      product.title.toLowerCase().includes(q) ||
      product.vendor.toLowerCase().includes(q) ||
      (product.description || '').toLowerCase().includes(q)
  );
}

export function filterByCategory(products, category) {
  if (category === 'all') {
    return products;
  }
  return products.filter((product) => product.category === category);
}

// Сортировка применяется к копии массива — исходные данные не меняются.
export function sortProducts(products, sort) {
  if (sort === 'price-asc') {
    return [...products].sort((a, b) => a.price - b.price);
  }
  if (sort === 'price-desc') {
    return [...products].sort((a, b) => b.price - a.price);
  }
  if (sort === 'title') {
    return [...products].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }
  return products;
}

export function formatPrice(value) {
  return value.toLocaleString('ru-RU') + ' \u20BD';
}
