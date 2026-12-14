// Модальное окно выбора размера при добавлении в корзину.
// Нативный <dialog>: Esc закрывает, клик по фону тоже.

import { useEffect, useRef, useState } from 'react';

export default function SizeModal({ product, onClose, onConfirm }) {
  const dialogRef = useRef(null);
  const [size, setSize] = useState('S');

  useEffect(() => {
    if (product && dialogRef.current && !dialogRef.current.open) {
      setSize('S');
      dialogRef.current.showModal();
    }
  }, [product]);

  if (!product) {
    return null;
  }

  function close() {
    dialogRef.current.close();
    onClose();
  }

  return (
    <dialog
      className="size-dialog"
      ref={dialogRef}
      aria-label={'Выбор размера: ' + product.title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          close();
        }
      }}
    >
      <button type="button" className="size-dialog__close" aria-label="Закрыть" onClick={close}>×</button>
      <h2>{product.title}</h2>
      <p className="size-dialog__price">{product.price.toLocaleString('ru-RU')} ₽</p>

      <fieldset className="size-picker">
        <legend>Выберите размер</legend>
        {product.sizes.map((s) => (
          <label key={s} className={size === s ? 'size-chip size-chip--active' : 'size-chip'}>
            <input
              type="radio"
              name="modal-size"
              value={s}
              checked={size === s}
              onChange={() => setSize(s)}
            />
            <span>{s}</span>
          </label>
        ))}
      </fieldset>

      <div className="order-form__actions">
        <button
          type="button"
          className="button"
          onClick={() => {
            onConfirm(product.id, size);
            close();
          }}
        >
          Добавить в корзину
        </button>
        <button type="button" className="button button--secondary" onClick={close}>Отмена</button>
      </div>
    </dialog>
  );
}
