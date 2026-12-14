// Блог «Модный приговор» (КР №5): журнальная вёрстка — главный материал
// крупно, остальные сеткой; рубрики, serif-заголовки.

import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const POSTS = [
  {
    tag: 'Тренды',
    date: '14 декабря 2026 · 4 мин',
    title: 'Тренд зимы 2027: пушистый кардиган как база гардероба',
    text: 'Шерсть альпаки снова в топе. Разбираем, с чем носить пушистый кардиган: от джинсов до кожаной юбки. Плюс правило трёх цветов, чтобы образ не рассыпался.',
    image: 'images/products/p1.webp',
    product: 1,
    featured: true
  },
  {
    tag: 'Разбор',
    date: '7 декабря 2026 · 3 мин',
    title: 'Воротник-стойка: свитер, который стройнит',
    text: 'Высокая горловина вытягивает силуэт и заменяет шарф. Один такой свитер закрывает офис, прогулку и свидание — проверили на себе.',
    image: 'images/products/p3.webp',
    product: 3
  },
  {
    tag: 'Цвет',
    date: '30 ноября 2026 · 5 мин',
    title: 'Платье-капля: бордо вместо чёрного',
    text: 'Почему винный цвет вытесняет total black этой зимой и с какой обувью его сочетать. И при чём тут Модный приговор — читайте внутри.',
    image: 'images/products/p8.webp',
    product: 8
  },
  {
    tag: 'Приговор',
    date: '23 ноября 2026 · 6 мин',
    title: 'Модный приговор: пять антипар полгода назад и сейчас',
    text: 'Строгий разбор пяти образов от наших подписчиц: что оправдано, что нет, и как один аксессуар меняет весь приговор.',
    image: 'images/products/p10.webp',
    product: 10
  }
];

export default function BlogPage() {
  // Заголовок вкладки, как у отдельных страниц КР-4.
  useEffect(() => {
    document.title = 'Модный приговор — блог DECOTA';
  }, []);

  return (
    <main className="page">
      <div className="blog-head">
        <p className="blog-head__kicker">Блог DECOTA</p>
        <h1 className="blog-head__title">Модный приговор</h1>
        <p className="blog-head__lead">Тренды, разборы образов и честные вердикты — без воды.</p>
      </div>

      <ul className="blog-list">
        {POSTS.map((post) => (
          <li
            className={post.featured ? 'blog-card blog-card--featured' : 'blog-card'}
            key={post.title}
          >
            <Link className="blog-card__image-wrap" to={'/catalog/' + post.product}>
              <img src={import.meta.env.BASE_URL + post.image} alt={post.title} loading="lazy" />
            </Link>
            <div className="blog-card__body">
              <p className="blog-card__meta">
                <span className="blog-card__tag">{post.tag}</span>
                {post.date}
              </p>
              <h2 className="blog-card__title">
                <Link to={'/catalog/' + post.product}>{post.title}</Link>
              </h2>
              <p className="blog-card__excerpt">{post.text}</p>
              <Link className="blog-card__more" to={'/catalog/' + post.product}>
                Читать <span aria-hidden="true">→</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
