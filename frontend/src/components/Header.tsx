import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ChevronDown, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { CATALOG_CATEGORIES, NAV_LINKS } from '../config/navigation';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/images/logo-v2.svg';

export default function Header() {
  const { itemCount } = useCart();
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const shopToggle = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setMenuOpen(false);
    setShopOpen(false);
    setQuery(new URLSearchParams(location.search).get('search') ?? '');
  }, [location.pathname, location.search]);

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    navigate(value ? `/all-pills?search=${encodeURIComponent(value)}` : '/all-pills');
  }

  return (
    <header className="store-header relative z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-[88rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-2 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)_minmax(14rem,24rem)_auto] lg:gap-x-5 lg:px-8">
        <Link to="/" className="col-start-1 row-start-1 inline-flex w-fit min-w-0 items-center gap-1 justify-self-start text-[#123c36] sm:gap-3">
          <img src={logo} width="76" height="76" alt="" className="h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14" />
          <span className="font-serif text-lg font-bold leading-tight sm:text-xl lg:whitespace-nowrap lg:text-2xl">PureProtocol</span>
        </Link>
        <nav id="store-navigation" aria-label="Main navigation" className={`col-span-full order-4 gap-1 border-t border-slate-100 pt-2 ${menuOpen ? 'grid' : 'hidden'} lg:order-none lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:flex lg:items-center lg:justify-center lg:gap-1 lg:border-0 lg:pt-0`}>
          {NAV_LINKS.map(({ path, label }) => {
            const link = <NavLink end={path === '/'} to={path} onClick={() => { setMenuOpen(false); setShopOpen(false); }} className={({ isActive }) => `flex min-h-10 grow items-center rounded-full px-3 text-sm font-semibold transition-colors ${isActive ? 'bg-[#edf5f1] text-[#123c36]' : 'text-slate-700 hover:bg-[#f1f7f3] hover:text-[#165c56]'}`}>{label === 'Shop' ? 'All Category' : label}</NavLink>;
            if (path !== '/all-pills') return <div key={path}>{link}</div>;
            return <div key={path} className="relative" onPointerEnter={(event) => { if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 1024px)').matches) setShopOpen(true); }} onPointerLeave={(event) => { if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) setShopOpen(false); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setShopOpen(false); }} onKeyDown={(event) => { if (event.key === 'Escape' && shopOpen) { setShopOpen(false); shopToggle.current?.focus(); } }}>
              <div className="flex items-center">{link}<button ref={shopToggle} type="button" aria-label="Shop categories" aria-expanded={shopOpen} aria-controls="shop-categories" onClick={() => setShopOpen(!shopOpen)} className="grid h-10 w-8 place-items-center rounded-full text-[#165c56] hover:bg-[#edf5f1]"><ChevronDown size={16} aria-hidden="true" className={shopOpen ? 'rotate-180' : undefined} /></button></div>
              <ul id="shop-categories" className={`${shopOpen ? 'grid' : 'hidden'} grid-cols-1 gap-1 bg-white p-2 sm:grid-cols-2 lg:fixed lg:left-1/2 lg:top-[6.5rem] lg:w-[min(72rem,calc(100vw-3rem))] lg:max-w-[calc(100vw-3rem)] lg:-translate-x-1/2 lg:grid-cols-4 lg:gap-2 lg:rounded-2xl lg:border lg:border-slate-200 lg:p-5 lg:shadow-xl`}>{CATALOG_CATEGORIES.map((category) => <li key={category.path}><Link to={category.path} onClick={() => { setMenuOpen(false); setShopOpen(false); }} className="category-menu-link"><img src={category.image} alt="" loading="lazy" /><span>{category.label}</span></Link></li>)}</ul>
            </div>;
          })}
        </nav>
        <form role="search" onSubmit={search} className="relative col-span-2 row-start-2 lg:col-span-1 lg:col-start-3 lg:row-start-1">
          <input type="search" list="catalog-categories" aria-label="Search products" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products or categories" className="w-full rounded-full border border-slate-200 bg-[#f7faf9] py-2.5 pl-4 pr-12 text-sm text-slate-900" />
          <datalist id="catalog-categories">
            {CATALOG_CATEGORIES.map(({ label }) => <option key={label} value={label} />)}
          </datalist>
          <button type="submit" aria-label="Submit search" className="absolute inset-y-0 right-0 grid w-11 place-items-center text-[#165c56]"><Search size={19} /></button>
        </form>
        <div className="col-start-2 row-start-1 flex items-center gap-1 justify-self-end text-[#165c56] lg:col-start-4">
          <Link to={isAuthenticated ? '/account' : '/login'} aria-label={isAuthenticated ? 'Account' : 'Sign in'} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-[#edf5f1]"><User size={21} /></Link>
          <Link to="/cart" aria-label={`Cart, ${itemCount} items`} className="relative grid h-11 w-11 place-items-center rounded-xl hover:bg-[#edf5f1]">
            <ShoppingCart size={21} />
            {itemCount > 0 && <span className="absolute right-0 top-0 rounded-full bg-[#165c56] px-1.5 text-xs text-white">{itemCount}</span>}
          </Link>
          <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="store-navigation" onClick={() => { setMenuOpen(!menuOpen); setShopOpen(false); }} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-[#edf5f1] lg:hidden">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
