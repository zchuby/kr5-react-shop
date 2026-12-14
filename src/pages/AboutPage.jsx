// Страница «О нас» (как в КР-4): бренд, ценности, FAQ, миссия, шоурум.

import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const FAQ = [
  {
    q: 'Как выбрать размер?',
    a: 'Мы шьём по стандартной российской сетке XS–L с посадкой по фигуре. Если сомневаетесь между двумя размерами — берите меньший для плотной посадки и больший для оверсайза.'
  },
  {
    q: 'Как быстро придёт заказ?',
    a: 'Отправляем в день заказа, если он оформлен до 16:00. Доставка по России 1–3 дня, в Москве можно забрать из шоурума в день заказа.'
  },
  {
    q: 'Можно примерить перед выкупом?',
    a: 'Да, при получении можно примерить вещь, и если не подошла — сразу отказаться. Также действует возврат в течение 14 дней.'
  },
  {
    q: 'Как ухаживать за вещами с альпакой?',
    a: 'Деликатная стирка при 30°C или химчистка, сушка в горизонтальном виде — и кардиганы сохранят вид не один сезон.'
  },
  {
    q: 'Есть ли программа лояльности?',
    a: 'Да, промокод DECOTA10 даёт 10% на первый заказ, постоянным покупателям присылаем персональные промокоды на e-mail.'
  }
];

export default function AboutPage() {
  // Заголовок вкладки, как у отдельных страниц КР-4.
  useEffect(() => {
    document.title = 'О нас — DECOTA';
  }, []);

  return (
    <main className="page">
      <h1>О нас</h1>
      <p className="page-lead">DECOTA — магазин женской одежды для тех, кто ценит уютные материалы и спокойные цвета.</p>

      <section className="section">
        <h2>О бренде</h2>
        <p>
          Мы начали с небольшой коллекции вязаных кардиганов и выросли в магазин с семью
          категориями: кардиганы, свитеры, топы и корсеты, платья, юбки, бомберы и костюмы.
          Каждая вещь — из приятных к телу материалов с шерстью альпаки и вискозой, в базовых
          оттенках от молочного до шоколадного.
        </p>
        <p>
          Наша идея проста: одежда, которую легко сочетать между собой. Купил кардиган —
          к нему подходят и платье, и юбка, и топ из коллекции.
        </p>
      </section>

      <section className="section">
        <h2>Что для нас важно</h2>
        <ul className="category-tiles">
          <li>Материалы, приятные к телу</li>
          <li>Посадка по фигуре XS–L</li>
          <li>Спокойная базовая палитра</li>
          <li>Честные цены без накруток</li>
        </ul>
      </section>

      <section className="section">
        <h2>Частые вопросы</h2>
        {FAQ.map((item) => (
          <details className="faq__item" key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>

      <section className="section">
        <h2>Команда</h2>
        <p>
          Нас немного, но каждый на своём месте: дизайнер продумывает посадку и сочетаемость
          цветов, технолог следит за составами и качеством пошива, а команда шоурума встречает
          вас на примерках. Мы сами носим то, что шьём, и тестируем каждую модель до запуска.
        </p>
        <blockquote className="mission">
          <p className="mission__text">
            «Мы верим, что базовый гардероб не должен быть скучным: качественные материалы,
            продуманная посадка и спокойные цвета — из этого собирается одежда, которую
            хочется носить каждый день».
          </p>
          <cite className="mission__author">— команда DECOTA</cite>
        </blockquote>
      </section>


        <section className="section">
          <h2>Свяжитесь с нами</h2>
          <ul className="contact-channels">
            <li>
              <a className="contact-channel" href="tel:+74951234567">
                <svg className="contact-channel__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>
                <span className="contact-channel__label">+7 (495) 123-45-67</span>
              </a>
            </li>
            <li className="contact-channel contact-channel--time" aria-label="Время работы">
              <svg className="contact-channel__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 16a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm.5-11h-1.5v5l4.2 2.6.8-1.3-3.5-2.2V9zM6.2 2.4 2.4 6.2l1.4 1.4 3.8-3.8-1.4-1.4zm11.6 0-1.4 1.4 3.8 3.8 1.4-1.4-3.8-3.8z"/></svg>
              <span className="contact-channel__label">Пн–Пт 10:00–21:00</span>
            </li>
            <li>
              <a className="contact-channel" href="mailto:hello@decota.example">
                <svg className="contact-channel__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><g transform="translate(3 3) scale(0.75)"><path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.6 0 3.1-.4 4.4-1.1l-1.3-1.6c-1 .5-2 .7-3.1.7-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8c0 1.6-.5 2.7-1.3 2.7-.7 0-1.2-.6-1.2-1.7V7.5h-2v1.1A4 4 0 0 0 12 7.5a4.5 4.5 0 1 0 4.5 4.5c0-.4 0-.7-.1-1 .5.5 1.2.8 2 .8 2 0 3.1-1.7 3.1-4.3C21.5 6 17.3 2 12 2zm0 12.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></g></svg>
                <span className="contact-channel__label">hello@decota.example</span>
              </a>
            </li>
            <li className="contact-social-row">
              <a className="contact-channel" href="#" rel="nofollow">
                <svg className="contact-channel__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M21.9 4.6c.3-1.3-.9-2-2-1.6L2.7 9.7c-1.3.5-1.2 1.9-.2 2.3l4.4 1.4 1.7 5.2c.3.9 1.5 1.2 2.2.5l2.5-2.4 4.5 3.3c.8.6 2 .2 2.2-.8l3.9-14.6zM8.5 12.9l9.4-5.9c.4-.3.8.2.5.5l-7.7 7-.3 3-1.9-4.6z"/></svg>
                <span className="contact-channel__label">Telegram</span>
              </a>
              <span className="footer-social-row__sep">·</span>
              <a className="contact-channel" href="#" rel="nofollow">
                <svg className="contact-channel__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M13.1 17.6c-5.3 0-8.4-3.7-8.5-9.8h2.7c.1 4.5 2.1 6.4 3.7 6.8V7.8h2.5v3.9c1.6-.2 3.2-1.9 3.8-3.9h2.5c-.4 2.4-2.1 4.1-3.3 4.8 1.2.6 3.1 2.1 3.8 4.9h-2.8c-.6-1.8-2-3.2-4.1-3.4v3.4h-.3z"/></svg>
                <span className="contact-channel__label">ВКонтакте</span>
              </a>
            </li>
          </ul>
        </section>

        <section className="section">
          <h2>Мы на карте</h2>
          <div className="map-frame">
            <iframe
              src="https://yandex.ru/map-widget/v1/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%9D%D0%B8%D0%B6%D0%BD%D0%B8%D0%B9%20%D0%9A%D0%B8%D1%81%D0%B5%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%BF%D0%B5%D1%80%D0%B5%D1%83%D0%BB%D0%BE%D0%BA%2C%205&z=16"
              width="100%" height="420" frameBorder="0" allowFullScreen={true}
              title="Карта: шоурум DECOTA" loading="lazy"></iframe>
          </div>
        </section>

      <section className="section">
        <h2>Шоурум</h2>
        <div className="about-grid">
          <div className="about-grid__text">
            <p>
              Приходите примерить одежду вживую: Москва, Нижний Кисельный переулок, 5,
              вход со двора, 2 этаж. В шоуруме представлены модели всего каталога,
              администратор поможет с размерами и подберёт комплекты.
            </p>
            <ul className="features">
              <li>примерка и консультация — бесплатно;</li>
              <li>забрать онлайн-заказ можно в день оформления;</li>
              <li>работаем Пн–Пт 10:00–21:00, Сб 10:00–20:00, Вс 11:00–19:00.</li>
            </ul>
          </div>
          <div className="about-grid__cards">
            <div className="stat"><b>7</b><span>категорий одежды</span></div>
            <div className="stat"><b>XS–L</b><span>размерная сетка</span></div>
            <div className="stat"><b>14 дней</b><span>на возврат</span></div>
          </div>
        </div>
        <div className="hero__actions">
          <Link className="button" to="/catalog">Перейти к покупкам</Link>
          <Link className="button button--secondary" to="/profile">Личный кабинет</Link>
        </div>
      </section>
    </main>
  );
}
