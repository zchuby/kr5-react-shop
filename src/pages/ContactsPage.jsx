// Контакты (КР №5): шоурум + FAQ, карта, каналы связи, форма обратной связи.
// Раскладка как в КР-4 — две колонки зигзагом.

import { useEffect, useState } from 'react';
import { useNotify } from '../store/NotifyContext';

const FAQ = [
  {
    q: 'Как оформить заказ?',
    a: 'Через каталог на сайте — корзина работает круглосуточно. Или позвоните в шоурум: поможем подобрать размер и оформим заказ за вас.'
  },
  {
    q: 'Можно приехать в шоурум без записи?',
    a: 'Да, мы работаем в обычном режиме. Для примерки конкретных вещей лучше позвонить заранее — отложим ваш размер.'
  },
  {
    q: 'Как вернуть или обменять вещь?',
    a: 'Возврат в течение 14 дней без объяснения причин. Вещь можно привести в шоурум или отправить курьером — подробности подскажем по телефону.'
  },
  {
    q: 'Работаете ли вы с юридическими лицами?',
    a: 'Да, выставляем счёт на оплату и полный пакет документов. Оставьте заявку через форму ниже или напишите на hello@decota.example.'
  }
];

const PHONE_SVG = <svg className="contact-channel__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>;
const CLOCK_SVG = <svg className="contact-channel__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 16a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm.5-11h-1.5v5l4.2 2.6.8-1.3-3.5-2.2V9zM6.2 2.4 2.4 6.2l1.4 1.4 3.8-3.8-1.4-1.4zm11.6 0-1.4 1.4 3.8 3.8 1.4-1.4-3.8-3.8z"/></svg>;
const MAIL_SVG = <svg className="contact-channel__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><g transform="translate(3 3) scale(0.75)"><path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.6 0 3.1-.4 4.4-1.1l-1.3-1.6c-1 .5-2 .7-3.1.7-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8c0 1.6-.5 2.7-1.3 2.7-.7 0-1.2-.6-1.2-1.7V7.5h-2v1.1A4 4 0 0 0 12 7.5a4.5 4.5 0 1 0 4.5 4.5c0-.4 0-.7-.1-1 .5.5 1.2.8 2 .8 2 0 3.1-1.7 3.1-4.3C21.5 6 17.3 2 12 2zm0 12.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></g></svg>;
const TG_SVG = <svg className="contact-channel__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M21.9 4.6c.3-1.3-.9-2-2-1.6L2.7 9.7c-1.3.5-1.2 1.9-.2 2.3l4.4 1.4 1.7 5.2c.3.9 1.5 1.2 2.2.5l2.5-2.4 4.5 3.3c.8.6 2 .2 2.2-.8l3.9-14.6zM8.5 12.9l9.4-5.9c.4-.3.8.2.5.5l-7.7 7-.3 3-1.9-4.6z"/></svg>;
const VK_SVG = <svg className="contact-channel__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M13.1 17.6c-5.3 0-8.4-3.7-8.5-9.8h2.7c.1 4.5 2.1 6.4 3.7 6.8V7.8h2.5v3.9c1.6-.2 3.2-1.9 3.8-3.9h2.5c-.4 2.4-2.1 4.1-3.3 4.8 1.2.6 3.1 2.1 3.8 4.9h-2.8c-.6-1.8-2-3.2-4.1-3.4v3.4h-.3z"/></svg>;
const PIN_SVG = <svg className="loc-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactsPage() {
  // Заголовок вкладки, как у отдельных страниц КР-4.
  useEffect(() => {
    document.title = 'Контакты — DECOTA';
  }, []);

  const notify = useNotify();
  const [form, setForm] = useState({ name: '', email: '', text: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(patch) {
    setForm((prev) => ({ ...prev, ...patch }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) {
      next.name = 'Укажите имя.';
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      next.email = 'Укажите корректный e-mail.';
    }
    if (form.text.trim().length < 5) {
      next.text = 'Напишите сообщение.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) {
      return;
    }
    setSent(true);
    setForm({ name: '', email: '', text: '' });
    notify.success('Сообщение отправлено', 'Ответим на e-mail в рабочее время');
  }

  return (
    <main className="page">
      <h1>Контакты</h1>
      <p className="page-lead">Шоурум в Москве, доставка по всей России.</p>

      <div className="contacts-layout">
        <section className="contacts" aria-label="Шоурум и частые вопросы">
          <h2 className="visually-hidden">Шоурум DECOTA</h2>
          <ul className="contacts__list">
            <li className="contacts__item">
              <h3 className="contacts__item-title">{PIN_SVG}Шоурум DECOTA</h3>
              <p className="contacts__item-text">
                Москва, Нижний Кисельный пер., 5<br />
                тел. +7 (495) 123-45-67<br />
                вход со двора, 2 этаж<br />
                Пн–Пт 10:00–21:00, Сб 10:00–20:00, Вс 11:00–19:00
              </p>
            </li>
          </ul>

          <h2 className="section__title">Частые вопросы</h2>
          <div className="faq">
            {FAQ.map((item) => (
              <details className="faq__item" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section" aria-label="Карта шоурума">
          <h2 className="section__title">Мы на карте</h2>
          <p className="page-lead">Шоурум в центре Москвы — приходите на примерку.</p>

          <div className="map-frame">
            <iframe
              src="https://yandex.ru/map-widget/v1/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%9D%D0%B8%D0%B6%D0%BD%D0%B8%D0%B9%20%D0%9A%D0%B8%D1%81%D0%B5%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%BF%D0%B5%D1%80%D0%B5%D1%83%D0%BB%D0%BE%D0%BA%2C%205&z=16"
              width="100%"
              height="420"
              frameBorder="0"
              allowFullScreen="true"
              title="Карта: шоурум DECOTA"
              loading="lazy"
            />
          </div>
        </section>

        <section className="section" aria-label="Способы связи">
          <h2 className="section__title">Свяжитесь с нами</h2>
          <ul className="contact-channels contact-channels--grid">
            <li>
              <a className="contact-channel" href="tel:+74951234567">
                {PHONE_SVG}
                <span className="contact-channel__label">+7 (495) 123-45-67</span>
              </a>
            </li>
            <li className="contact-channel contact-channel--time" aria-label="Время работы">
              {CLOCK_SVG}
              <span className="contact-channel__label">Пн–Пт 10:00–21:00</span>
            </li>
            <li>
              <a className="contact-channel" href="mailto:hello@decota.example">
                {MAIL_SVG}
                <span className="contact-channel__label">hello@decota.example</span>
              </a>
            </li>
            <li className="contact-social-row">
              <a className="contact-channel" href="#" rel="nofollow">{TG_SVG}<span className="contact-channel__label">Telegram</span></a>
              <span className="footer-social-row__sep">·</span>
              <a className="contact-channel" href="#" rel="nofollow">{VK_SVG}<span className="contact-channel__label">ВКонтакте</span></a>
            </li>
          </ul>
        </section>

        <section className="section" aria-label="Форма обратной связи">
          <h2 className="section__title">Напишите нам</h2>
          <p className="page-lead">Ответим на e-mail в рабочее время — обычно в течение пары часов.</p>

          {sent ? (
            <p className="success-message" role="status">Сообщение отправлено! Ответим на e-mail в рабочее время.</p>
          ) : null}

          <form className="order-form" onSubmit={handleSubmit} noValidate>
            <div className="order-form__field">
              <label className="order-form__label" htmlFor="feedback-name">Имя <span aria-hidden="true">*</span></label>
              <input
                className="order-form__input"
                id="feedback-name"
                type="text"
                placeholder="Как к вам обращаться"
                value={form.name}
                onChange={(event) => update({ name: event.target.value })}
              />
              {errors.name ? <small className="order-form__error">{errors.name}</small> : null}
            </div>

            <div className="order-form__field">
              <label className="order-form__label" htmlFor="feedback-email">E-mail <span aria-hidden="true">*</span></label>
              <input
                className="order-form__input"
                id="feedback-email"
                type="email"
                placeholder="example@mail.ru"
                value={form.email}
                onChange={(event) => update({ email: event.target.value })}
              />
              {errors.email ? <small className="order-form__error">{errors.email}</small> : null}
            </div>

            <div className="order-form__field">
              <label className="order-form__label" htmlFor="feedback-text">Сообщение <span aria-hidden="true">*</span></label>
              <textarea
                className="order-form__input"
                id="feedback-text"
                rows="4"
                placeholder="Вопрос о товаре, заказе или сотрудничестве"
                value={form.text}
                onChange={(event) => update({ text: event.target.value })}
              />
              {errors.text ? <small className="order-form__error">{errors.text}</small> : null}
            </div>

            <div className="order-form__actions">
              <button className="button" type="submit">Отправить</button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
