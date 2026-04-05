import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/Toast';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import OrderSuccessPage from './pages/OrderSuccessPage';

// Pages that use their own full-screen layout (no shared navbar/footer)
const STANDALONE_ROUTES = ['/login', '/register'];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const isStandalone = STANDALONE_ROUTES.some(r => location.pathname.startsWith(r));

  return (
    <>
      <ScrollToTop />
      {!isStandalone && <Navbar />}
      <main className={isStandalone ? '' : 'min-h-screen'}>
        <Routes>
          <Route path="/"               element={<HomePage />} />
          <Route path="/products"       element={<ProductsPage />} />
          <Route path="/product/:id"    element={<ProductDetailPage />} />
          <Route path="/cart"           element={<CartPage />} />
          <Route path="/checkout"       element={<CheckoutPage />} />
          <Route path="/login"          element={<LoginPage />} />
          <Route path="/register"       element={<RegisterPage />} />
          <Route path="/profile"        element={<ProfilePage />} />
          <Route path="/order-success"  element={<OrderSuccessPage />} />
          {/* 404 */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center min-h-screen gap-4 text-center px-4">
              <p className="text-7xl">🥒</p>
              <h1 className="text-4xl font-black text-gray-900">404</h1>
              <p className="text-gray-500">This page has gone a bit sour.</p>
              <a href="/" className="btn-primary">Go Home</a>
            </div>
          } />
        </Routes>
      </main>
      {!isStandalone && <Footer />}
      <ToastContainer />
    </>
  );
}
