import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Link, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import useSEO from './utils/useSEO';

// Lazy load pages for performance optimization
const Home = lazy(() => import('./pages/Home'));
const Catalog = lazy(() => import('./pages/Catalog'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const OrderConfirmation = lazy(() => import('./pages/OrderConfirmation'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Reviews = lazy(() => import('./pages/Reviews'));
const FAQ = lazy(() => import('./pages/FAQ'));
const ShippingPolicy = lazy(() => import('./pages/ShippingPolicy'));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'));
const TrackOrder = lazy(() => import('./pages/TrackOrder'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const PaymentStatus = lazy(() => import('./pages/PaymentStatus'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const AccountDashboard = lazy(() => import('./pages/AccountDashboard'));
import ProtectedRoute from './components/ProtectedRoute';

// Simple Loading Fallback
const PageLoader = () => (
  <div role="status" className="mx-auto min-h-[50vh] max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <span className="sr-only">Loading page</span>
    <div aria-hidden="true" className="h-8 w-48 rounded-lg bg-slate-200" />
    <div aria-hidden="true" className="mt-6 h-52 rounded-2xl bg-[#edf5f1]" />
  </div>
);

const NotFound: React.FC = () => {
  useSEO({
    title: 'Page Not Found',
    description: 'The requested page could not be found on PureProtocol Store.',
    noIndex: true,
  });

  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-serif text-4xl font-bold text-[#123c36]">Page not found</h1>
      <p className="mt-4 text-slate-700">The address may have changed. You can return home or browse the catalog.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-5 font-semibold text-[#165c56]">
        <Link to="/" className="underline">Home</Link>
        <Link to="/all-pills" className="underline">Browse products</Link>
      </div>
    </section>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <Layout>
            <ErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/all-pills" element={<Catalog />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={
                    <ProtectedRoute>
                      <Checkout />
                    </ProtectedRoute>
                  } />
                  <Route path="/account" element={
                    <ProtectedRoute>
                      <AccountDashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/order-confirmation" element={<OrderConfirmation />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/reviews" element={<Reviews />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/shipping-policy" element={<ShippingPolicy />} />
                  <Route path="/refund-policy" element={<RefundPolicy />} />
                  <Route path="/track-order" element={<TrackOrder />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:id" element={<BlogPost />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/payment-status" element={<PaymentStatus />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </Layout>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
