// Личный кабинет (КР №5).
// «Вход» — имитация (имя и e-mail в localStorage). Внутри: профиль,
// история заказов и избранное.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import { formatPrice } from '../utils/productUtils';
import { useUser } from '../store/UserContext';
import { useCart } from '../store/CartContext';
import { validateOrderForm } from '../utils/formValidation';
import FormField from '../components/FormField';

function Login({ onLogin }) {
  const [values, setValues] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});

  function submit(event) {
    event.preventDefault();
    const validation = validateOrderForm(values);
    setErrors(validation);
    if (validation.name || validation.email) {
      return;
    }
    onLogin(values.name, values.email);
  }

  return (
    <main className="page">
      <h1>Личный кабинет</h1>
      <p className="page-lead">Войдите, чтобы видеть историю заказов и избранное.</p>

      <form className="order-form profile-form" onSubmit={submit} noValidate>
        <FormField label="Имя и фамилия" error={errors.name}>
          <input
            type="text"
            value={values.name}
            placeholder="Мария Иванова"
            onChange={(event) => setValues((prev) => ({ ...prev, name: event.target.value }))}
          />
        </FormField>

        <FormField label="E-mail" error={errors.email}>
          <input
            type="email"
            value={values.email}
            placeholder="example@mail.ru"
            onChange={(event) => setValues((prev) => ({ ...prev, email: event.target.value }))}
          />
        </FormField>

        <div className="order-form__actions">
          <button className="button" type="submit">Войти</button>
        </div>
        <p className="field__hint">Учебный проект: данные хранятся только в вашем браузере.</p>
      </form>
    </main>
  );
}

export default function ProfilePage() {
  // Заголовок вкладки, как у отдельных страниц КР-4.
  useEffect(() => {
    document.title = 'Личный кабинет — DECOTA';
  }, []);

  const { user, orders, login, logout } = useUser();
  const { favorites } = useCart();
  const [favoriteProducts, setFavoriteProducts] = useState([]);

  useEffect(() => {
    if (favorites.length === 0) {
      setFavoriteProducts([]);
      return;
    }
    getProducts()
      .then((all) => setFavoriteProducts(all.filter((p) => favorites.includes(p.id))))
      .catch(() => setFavoriteProducts([]));
  }, [favorites]);

  if (!user) {
    return <Login onLogin={login} />;
  }

  return (
    <main className="page">
      <div className="profile-head">
        <div>
          <h1>Привет, {user.name.split(' ')[0]}!</h1>
          <p className="page-lead">{user.email}</p>
        </div>
        <button type="button" className="button button--secondary" onClick={logout}>Выйти</button>
      </div>

      <section className="section">
        <h2>Мои заказы</h2>
        {orders.length === 0 ? (
          <div className="catalog-empty">
            <h3>Заказов пока нет</h3>
            <p>Оформите первый заказ — он появится здесь.</p>
            <Link className="button" to="/catalog">В каталог</Link>
          </div>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-card__head">
                <b>Заказ {order.number}</b>
                <span>{order.date}</span>
              </div>
              <ul className="order-card__items">
                {order.items.map((item) => (
                  <li key={item.id}>{item.title} — {item.quantity} × {formatPrice(item.price)}</li>
                ))}
              </ul>
              <p className="order-card__total">Итого: {formatPrice(order.total)}</p>
            </div>
          ))
        )}
      </section>

      <section className="section">
        <h2>Избранное</h2>
        {favoriteProducts.length === 0 ? (
          <div className="catalog-empty">
            <h3>Пусто</h3>
            <p>Жмите ★ на карточках в каталоге — модели сохранятся здесь.</p>
            <Link className="button" to="/catalog">В каталог</Link>
          </div>
        ) : (
          <div className="product-grid">
            {favoriteProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <Link className="product-card__overlay" to={'/catalog/' + product.id}>
                  <span className="visually-hidden">Открыть {product.title}</span>
                </Link>
                <img
                  className="product-card__image"
                  src={import.meta.env.BASE_URL + product.thumb}
                  alt={product.title}
                  width="516"
                  height="688"
                  loading="lazy"
                />
                <p className="product-card__title">{product.title}</p>
                <p className="product-card__price">{formatPrice(product.price)}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
