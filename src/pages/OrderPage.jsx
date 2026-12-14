// Оформление заказа: controlled-форма с валидацией.
// После успеха заказ попадает в личный кабинет (UserContext), корзина очищается.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import { formatPrice } from '../utils/productUtils';
import { validateOrderForm } from '../utils/formValidation';
import FormField from '../components/FormField';
import { useCart } from '../store/CartContext';
import { useUser } from '../store/UserContext';

const EMPTY = { name: '', email: '', phone: '', city: '', address: '', comment: '', agreement: false };

export default function OrderPage() {
  // Заголовок вкладки, как у отдельных страниц КР-4.
  useEffect(() => {
    document.title = 'Оформление заказа — DECOTA';
  }, []);

  const [products, setProducts] = useState([]);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const cart = useCart();
  const { user, addOrder } = useUser();

  useEffect(() => {
    getProducts().then(setProducts).catch(() => setProducts([]));
    // Подставляем данные из профиля, если пользователь «вошёл».
    if (user) {
      setValues((prev) => ({ ...prev, name: user.name, email: user.email }));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const rows = cart.items
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
    .filter((row) => row.product);
  const total = rows.reduce((sum, row) => sum + row.product.price * row.quantity, 0);

  function update(patch) {
    setValues((prev) => ({ ...prev, ...patch }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validation = validateOrderForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    // Имитация отправки: заказ уходит в личный кабинет.
    setStatus('sending');
    setTimeout(() => {
      const orderItems = rows.map((row) => ({
        id: row.id,
        title: row.product.title + ' (размер ' + (row.size || 'S') + ')',
        price: row.product.price,
        quantity: row.quantity
      }));
      addOrder(orderItems, total);
      cart.clearCart();
      setStatus('sent');
      setValues(EMPTY);
      setErrors({});
    }, 800);
  }

  if (cart.items.length === 0 && status !== 'sent') {
    return (
      <main className="page">
        <h1>Оформление заказа</h1>
        <div className="catalog-empty">
          <h3>Корзина пуста</h3>
          <p>Сначала добавьте одежду в корзину.</p>
          <Link className="button" to="/catalog">В каталог</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <h1>Оформление заказа</h1>
      <p className="page-lead">Заполните данные для доставки — менеджер перезвонит для подтверждения.</p>

      {status === 'sent' ? (
        <div className="state state--success" role="status">
          <p>Заказ оформлен! Он уже отображается в личном кабинете.</p>
          <div className="order-form__actions">
            <Link className="button" to="/profile">Мои заказы</Link>
            <Link className="button button--secondary" to="/catalog">Продолжить покупки</Link>
          </div>
        </div>
      ) : null}

      {rows.length > 0 ? (
        <section className="order-summary" aria-label="Состав заказа">
          <h2>Ваш заказ</h2>
          <ul>
            {rows.map((row) => (
              <li key={row.id}>
                {row.product.title} — {row.quantity} × {formatPrice(row.product.price)}
              </li>
            ))}
          </ul>
          <p className="cart-total">Итого: {formatPrice(total)}</p>
        </section>
      ) : null}

      {status !== 'sent' ? (
        <form className="order-form" onSubmit={handleSubmit} noValidate>
          <div className="order-form__row">
            <FormField label="Имя и фамилия" error={errors.name}>
              <input
                type="text"
                value={values.name}
                autoComplete="name"
                placeholder="Мария Иванова"
                onChange={(event) => update({ name: event.target.value })}
              />
            </FormField>

            <FormField label="Телефон" error={errors.phone} hint="Формат: +7 (900) 000-00-00">
              <input
                type="tel"
                value={values.phone}
                autoComplete="tel"
                placeholder="+7 (900) 000-00-00"
                onChange={(event) => update({ phone: event.target.value })}
              />
            </FormField>
          </div>

          <div className="order-form__row">
            <FormField label="E-mail" error={errors.email}>
              <input
                type="email"
                value={values.email}
                autoComplete="email"
                placeholder="example@mail.ru"
                onChange={(event) => update({ email: event.target.value })}
              />
            </FormField>

            <FormField label="Город" error={errors.city}>
              <input
                type="text"
                value={values.city}
                autoComplete="address-level2"
                placeholder="Москва"
                onChange={(event) => update({ city: event.target.value })}
              />
            </FormField>
          </div>

          <FormField label="Адрес или пункт выдачи" error={errors.address}>
            <input
              type="text"
              value={values.address}
              autoComplete="street-address"
              placeholder="ул. Примерная, 1, кв. 2"
              onChange={(event) => update({ address: event.target.value })}
            />
          </FormField>

          <FormField label="Комментарий">
            <textarea
              rows="3"
              value={values.comment}
              placeholder="Пожелания к заказу, удобное время звонка"
              onChange={(event) => update({ comment: event.target.value })}
            />
          </FormField>

          <FormField label="" error={errors.agreement}>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={values.agreement}
                onChange={(event) => update({ agreement: event.target.checked })}
              />
              <span>Согласен на обработку персональных данных</span>
            </label>
          </FormField>

          <div className="order-form__actions">
            <button className="button" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Оформляем…' : 'Оформить заказ'}
            </button>
          </div>
        </form>
      ) : null}
    </main>
  );
}
