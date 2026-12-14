// Страница 404: несуществующий маршрут.

import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="page">
      <div className="state">
        <h1>404</h1>
        <p>Такой страницы нет. Возможно, ссылка устарела.</p>
        <Link className="button" to="/">На главную</Link>
      </div>
    </main>
  );
}
