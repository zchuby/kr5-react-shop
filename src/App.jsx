// Корневой компонент: провайдеры и маршрутизация.
// Страницы подключаются лениво (React.lazy) — бандл делится на чанки,
// первая загрузка легче, каждая страница подгружается при переходе.

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './store/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';

const HomePage = lazy(() => import('./pages/HomePage'));
const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const OrderPage = lazy(() => import('./pages/OrderPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageFallback() {
  return (
    <main className="page" aria-busy="true">
      <div className="product-grid">
        {[1, 2, 3].map((n) => (
          <div className="product-card product-card--skeleton" key={n} aria-hidden="true">
            <div className="skeleton skeleton--image" />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line skeleton--short" />
          </div>
        ))}
      </div>
    </main>
  );
}

export default function App() {
  return (
    <CartProvider>
      {/* basename учитывает base-путь сборки: на GitHub Pages маршруты
          живут в подкаталоге /kr5-react-shop/, локально — в корне */}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Header />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:productId" element={<ProductPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}
