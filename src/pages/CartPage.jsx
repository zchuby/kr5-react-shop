// Корзина: состав, ±количество, промокод, сумма, переход к оформлению.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import { formatPrice } from '../utils/productUtils';
import { useCart, PROMO } from '../store/CartContext';

export default function CartPage() {
  // Заголовок вкладки, как у отдельных страниц КР-4.
  useEffect(() => {
    document.title = 'Корзина — DECOTA';
  }, []);

  const [products, setProducts] = useState([]);
  const [promoInput, setPromoInput] = useState('');
  const cart = useCart();

  useEffect(() => {
    getProducts().then(setProducts).catch(() => setProducts([]));
  }, []);

  const rows = cart.items
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
    .filter((row) => row.product);

  const subtotal = rows.reduce((sum, row) => sum + row.product.price * row.quantity, 0);
  const discount = cart.promoValid ? Math.round(subtotal * PROMO.discount) : 0;
  const total = subtotal - discount;

  return (
    <main className="page">
      <h1>Корзина</h1>
      <p className="page-lead">Проверьте состав заказа — количество можно менять на месте.</p>

      {rows.length === 0 ? (
        <div className="catalog-empty">
          <h3>Корзина пуста</h3>
          <p>Выберите одежду в каталоге и нажмите «В корзину».</p>
          <Link className="button" to="/catalog">Перейти в каталог</Link>
        </div>
      ) : (
        <>
          {rows.map((row) => (
            <div className="cart-item" key={row.id + '-' + row.size}>
              {/* Клик по фото или названию ведёт на страницу товара */}
              <Link to={'/catalog/' + row.product.id} className="cart-item__link">
                <img
                  className="cart-item__image"
                  src={import.meta.env.BASE_URL + row.product.thumb}
                  alt={row.product.title}
                  width="96"
                  height="128"
                />
              </Link>
              <div className="cart-item__info">
                <h3 className="cart-item__title">
                  <Link to={'/catalog/' + row.product.id} className="cart-item__link">{row.product.title}</Link>
                </h3>
                <p className="cart-item__vendor">арт. {row.product.vendor} · размер {row.size}</p>
                <p className="cart-item__price">
                  {formatPrice(row.product.price)} × {row.quantity} шт = {formatPrice(row.product.price * row.quantity)}
                </p>
                <div className="cart-item__controls">
                  <button type="button" className="button button--secondary" onClick={() => cart.setQuantity(row.id, row.size, row.quantity - 1)}>−</button>
                  <button type="button" className="button button--secondary" onClick={() => cart.setQuantity(row.id, row.size, row.quantity + 1)}>+</button>
                  <button type="button" className="button" onClick={() => cart.removeFromCart(row.id, row.size)}>Удалить</button>
                </div>
              </div>
            </div>
          ))}

          <div className="promo">
            <label className="field">
              <span className="field__label">Промокод</span>
              <input
                type="text"
                value={promoInput}
                placeholder={PROMO.code}
                onChange={(event) => setPromoInput(event.target.value)}
              />
            </label>
            <button type="button" className="button button--secondary" onClick={() => cart.applyPromo(promoInput)}>
              Применить
            </button>
            {cart.promo ? (
              cart.promoValid
                ? <p className="field__hint promo__ok">Промокод применён: −10%</p>
                : <p className="field__error" role="alert">Такого промокода нет</p>
            ) : null}
          </div>

          <p className="cart-total">
            {discount > 0 ? <s>{formatPrice(subtotal)}</s> : null}
            {' '}Итого: {formatPrice(total)}
          </p>

          <div className="order-form__actions">
            <Link className="button" to="/order">Оформить заказ</Link>
            <button type="button" className="button button--secondary" onClick={cart.clearCart}>Очистить корзину</button>
          </div>
        </>
      )}
    </main>
  );
}
