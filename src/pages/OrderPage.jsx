// Форма заявки с валидацией, черновиком в localStorage
// и имитацией отправки (самостоятельные доработки КР №5).

import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';
import { validateOrderForm } from '../utils/formValidation';
import FormField from '../components/FormField';
import { useCart } from '../store/CartContext';

const DRAFT_KEY = 'rakurs-spa-order-draft';
const EMPTY = { name: '', email: '', phone: '', productId: '', comment: '', agreement: false };

export default function OrderPage() {
  const [products, setProducts] = useState([]);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setProducts([]));

    // Черновик формы сохраняется в localStorage и восстанавливается.
    try {
      const draft = localStorage.getItem(DRAFT_KEY);
      if (draft) {
        setValues({ ...EMPTY, ...JSON.parse(draft) });
      }
    } catch {
      localStorage.removeItem(DRAFT_KEY);
    }
  }, []);

  useEffect(() => {
    if (status !== 'sent') {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    }
  }, [values, status]);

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

    // Имитация отправки на backend.
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setValues(EMPTY);
      setErrors({});
      localStorage.removeItem(DRAFT_KEY);
    }, 800);
  }

  return (
    <main className="page">
      <h1>Заявка на аренду</h1>
      <p className="page-lead">Заполните форму — администратор подтвердит бронь в течение 15 минут.</p>

      {status === 'sent' ? (
        <div className="state state--success" role="status">
          <p>Заявка отправлена! Администратор свяжется с вами.</p>
          <button type="button" className="button button--secondary" onClick={() => setStatus('idle')}>
            Отправить ещё одну
          </button>
        </div>
      ) : null}

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <div className="order-form__row">
          <FormField label="Имя" error={errors.name}>
            <input
              type="text"
              value={values.name}
              autoComplete="name"
              placeholder="Введите ваше имя"
              onChange={(event) => update({ name: event.target.value })}
            />
          </FormField>

          <FormField label="E-mail" error={errors.email}>
            <input
              type="email"
              value={values.email}
              autoComplete="email"
              placeholder="example@mail.ru"
              onChange={(event) => update({ email: event.target.value })}
            />
          </FormField>
        </div>

        <div className="order-form__row">
          <FormField label="Телефон" error={errors.phone} hint="Формат: +7 (900) 000-00-00">
            <input
              type="tel"
              value={values.phone}
              autoComplete="tel"
              placeholder="+7 (900) 000-00-00"
              onChange={(event) => update({ phone: event.target.value })}
            />
          </FormField>

          <FormField label="Зал" error={errors.productId}>
            <select
              value={values.productId}
              onChange={(event) => update({ productId: event.target.value })}
            >
              <option value="">Выберите зал</option>
              <option value="consultation">Нужна консультация</option>
              {products.map((product) => (
                <option key={product.id} value={String(product.id)}>
                  {product.title} — от {product.price} руб./час
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField label="Комментарий">
          <textarea
            rows="4"
            value={values.comment}
            placeholder="Количество часов, реквизит, пожелания к свету"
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
            <span>Согласен на обработку данных</span>
          </label>
        </FormField>

        <div className="order-form__actions">
          <button className="button" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
          </button>
        </div>
      </form>
    </main>
  );
}
