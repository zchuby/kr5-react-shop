// Блог «Модный приговор» (КР №5): тренды, разборы образов, вердикты.

import { Link } from 'react-router-dom';

const POSTS = [
  {
    date: '14 декабря 2026 · 4 мин',
    title: 'Тренд зимы 2027: пушистый кардиган как база гардероба',
    text: 'Шерсть альпаки снова в топе. Разбираем, с чем носить пушистый кардиган: от джинсов до кожаной юбки. Плюс правило трёх цветов, чтобы образ не рассыпался.',
    image: 'images/products/p1.webp',
    product: 1
  },
  {
    date: '7 декабря 2026 · 3 мин',
    title: 'Воротник-стойка: свитер, который стройнит',
    text: 'Высокая горловина вытягивает силуэт и заменяет шарф. Один такой свитер закрывает офис, прогулку и свидание — проверили на себе.',
    image: 'images/products/p3.webp',
    product: 3
  },
  {
    date: '30 ноября 2026 · 5 мин',
    title: 'Платье-капля: бордо вместо чёрного',
    text: 'Почему винный цвет вытесняет total black этой зимой и с какой обувью его сочетать. И при чём тут Модный приговор — читайте внутри.',
    image: 'images/products/p8.webp',
    product: 8
  },
  {
    date: '23 ноября 2026 · 6 мин',
    title: 'Модный приговор: пять антипар полгода назад и сейчас',
    text: 'Строгий разбор пяти образов от наших подписчиц: что оправдано, что нет, и как один аксессуар меняет весь приговор.',
    image: 'images/products/p10.webp',
    product: 10
  }
];

export default function BlogPage() {
  return (
    <main className="page">
      <h1>Модный приговор</h1>
      <p className="page-lead">Наш блог о моде: тренды, разборы образов и честные вердикты.</p>

      <ul className="blog-list">
        {POSTS.map((post) => (
          <li className="blog-card" key={post.title}>
            <img src={import.meta.env.BASE_URL + post.image} alt={post.title} width="360" height="480" loading="lazy" />
            <div>
              <p className="blog-card__meta">{post.date}</p>
              <h3>{post.title}</h3>
              <p>{post.text}</p>
              <Link className="button button--secondary" to={'/catalog/' + post.product}>Смотреть вещь</Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
