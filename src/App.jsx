// Корневой компонент: провайдеры и маршрутизация.
// Страницы подключаются лениво (React.lazy) — бандл делится на чанки.

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './store/CartContext';
import { ThemeProvider } from './store/ThemeContext';
import { UserProvider } from './store/UserContext';
import { NotifyProvider } from './store/NotifyContext';
import { CompareProvider } from './store/CompareContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import ToTopButton from './components/ToTopButton';
import CompareBar from './components/CompareBar';

const HomePage = lazy(() => import('./pages/HomePage'));
const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const OrderPage = lazy(() => import('./pages/OrderPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const ContactsPage = lazy(() => import('./pages/ContactsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageFallback() {
  return (
    <main className="page" aria-busy="true">
      <div className="product-grid">
        {[1, 2, 3, 4].map((n) => (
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
    <ThemeProvider>
      <NotifyProvider>
        <CartProvider>
          <CompareProvider>
            <UserProvider>
              {/* basename учитывает base-путь сборки (GitHub Pages) */}
              <BrowserRouter basename={import.meta.env.BASE_URL}>
                <Header />
                <Suspense fallback={<PageFallback />}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/catalog" element={<CatalogPage />} />
                    <Route path="/catalog/:productId" element={<ProductPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/order" element={<OrderPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/blog" element={<BlogPage />} />
                    <Route path="/contacts" element={<ContactsPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
                <Footer />
                <CompareBar />
                <ChatWidget />
                <ToTopButton />
              </BrowserRouter>
            </UserProvider>
          </CompareProvider>
        </CartProvider>
      </NotifyProvider>
    </ThemeProvider>
  );
}
