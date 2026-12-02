import React, { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import TopBar from './TopBar';
import ScrollReveal from './ScrollReveal';
import CustomerHelper from './CustomerHelper';

interface LayoutProps {
  children: ReactNode;
}

const pageLabels: Record<string, string> = {
  '/all-pills': 'Catalog',
  '/blog': 'Blog',
  '/shipping-policy': 'Shipping policy',
  '/refund-policy': 'Refund policy',
  '/privacy-policy': 'Privacy policy',
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  const parent = pathname.startsWith('/product/') ? '/all-pills' : pathname.startsWith('/blog/') ? '/blog' : undefined;
  const label = pageLabels[pathname] ?? (parent === '/blog' ? 'Article' : parent ? 'Product details' : undefined);
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <TopBar />
      <Header />
      <ScrollReveal />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <main id="main-content" className="flex-grow" tabIndex={-1}>
        {label && (
          <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 text-sm text-slate-700 sm:px-6 lg:px-8">
            <Link to="/" className="text-[#165c56] underline">Home</Link>
            <span aria-hidden="true">/</span>
            {parent && <><Link to={parent} className="text-[#165c56] underline">{pageLabels[parent]}</Link><span aria-hidden="true">/</span></>}
            <span aria-current="page">{label}</span>
          </nav>
        )}
        {children}
      </main>
      <Footer />
      <CustomerHelper />
    </div>
  );
};

export default Layout;
