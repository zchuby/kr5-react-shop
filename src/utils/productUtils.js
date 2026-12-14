// Утилиты каталога (КР №5).

export function filterByQuery(products, query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return products;
  }
  return products.filter(
    (product) =>
      product.title.toLowerCase().includes(q) ||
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
  return value.toLocaleString('ru-RU') + ' руб.';
}

// ===== Фильтр «свободен на дату и время» =====

// Бронь занимает часы [time, time + hours). Слот свободен, если ни одна бронь
// зала не накрывает запрошенный час: start <= slot < start + hours.
export function isHallFreeAt(product, bookings, date, time) {
  if (!date || !time) {
    return true;
  }
  const slot = toMinutes(time);
  return !bookings.some(
    (booking) =>
      booking.productId === product.id &&
      booking.date === date &&
      slot >= toMinutes(booking.time) &&
      slot < toMinutes(booking.time) + booking.hours * 60
  );
}

// Диапазон занятости зала в выбранный день (для подписи «Занят с ... до ...»).
export function busyRangeAt(product, bookings, date, time) {
  if (!date || !time) {
    return null;
  }
  const slot = toMinutes(time);
  const booking = bookings.find(
    (b) =>
      b.productId === product.id &&
      b.date === date &&
      slot >= toMinutes(b.time) &&
      slot < toMinutes(b.time) + b.hours * 60
  );
  if (!booking) {
    return null;
  }
  return {
    from: booking.time,
    to: toTime(toMinutes(booking.time) + booking.hours * 60)
  };
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function toTime(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
}
