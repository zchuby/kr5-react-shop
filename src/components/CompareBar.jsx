// Таблица сравнения (КР №5): модальное окно, открывается кнопкой ⇄ в шапке.

import { useEffect, useRef, useState } from 'react';
import { useCompare } from '../store/CompareContext';
import { getProducts, CATEGORIES } from '../api/productsApi';
import { formatPrice } from '../utils/productUtils';

export default function CompareBar() {
  const { list, clear, dialogOpen, closeCompare } = useCompare();
  const [products, setProducts] = useState([]);
  const dialogRef = useRef(null);

  // Товары догружаем лениво — только когда в сравнении что-то есть.
  useEffect(() => {
    if (list.length === 0) {
      return;
    }
    let cancelled = false;
    getProducts().then((data) => {
      if (!cancelled) {
        setProducts(data);
      }
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [list.length]);

  useEffect(() => {
    if (dialogOpen && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [dialogOpen]);

  function closeDialog() {
    dialogRef.current?.close();
    closeCompare();
  }

  if (list.length === 0) {
    return null;
  }

  const chosen = list
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  const rows = [
    { name: 'Название', value: (p) => p.title },
    { name: 'Артикул', value: (p) => p.vendor },
    { name: 'Категория', value: (p) => CATEGORIES.find((c) => c.id === p.category)?.title || p.category },
    { name: 'Цена', value: (p) => formatPrice(p.price) },
    { name: 'Размеры', value: (p) => p.sizes ? p.sizes.join(', ') : '—' },
    { name: 'Наличие', value: (p) => (p.isAvailable ? 'В наличии' : 'Нет в наличии') },
    { name: 'Состав', value: (p) => p.description }
  ];

  return (
    <dialog
      className="compare-dialog"
      ref={dialogRef}
      aria-label="Сравнение товаров"
      onClose={closeCompare}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          closeDialog();
        }
      }}
    >
      <button type="button" className="compare-dialog__close" aria-label="Закрыть" onClick={closeDialog}>×</button>
      <h2>Сравнение товаров</h2>

      <div className="compare-row compare-row--img">
        <div className="compare-row__name">Фото</div>
        {chosen.map((product) => (
          <div key={product.id}>
            <img
              className="compare-row__img"
              src={import.meta.env.BASE_URL + product.thumb}
              alt={product.title}
            />
          </div>
        ))}
      </div>

      {rows.map((row) => (
        <div className="compare-row" key={row.name}>
          <div className="compare-row__name">{row.name}</div>
          {chosen.map((product) => (
            <div key={product.id}>{row.value(product)}</div>
          ))}
        </div>
      ))}

      <div className="order-form__actions">
        <button type="button" className="button button--secondary" onClick={clear}>Очистить сравнение</button>
      </div>
    </dialog>
  );
}
