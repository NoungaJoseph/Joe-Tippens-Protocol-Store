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
    <header className="relative z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,36rem)_minmax(0,1fr)] lg:gap-x-6 lg:px-8">
        <Link to="/" className="col-start-1 row-start-1 inline-flex w-fit min-w-0 items-center gap-1 justify-self-start text-[#123c36] sm:gap-3">
          <img src={logo} width="76" height="76" alt="" className="h-12 w-12 shrink-0 object-contain sm:h-[76px] sm:w-[76px]" />
          <span className="font-serif text-lg font-bold leading-tight sm:text-2xl lg:whitespace-nowrap lg:text-3xl">Pure Protocol</span>
        </Link>
        <form role="search" onSubmit={search} className="relative col-span-2 row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
          <input type="search" list="catalog-categories" aria-label="Search products" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by product or category" className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-4 pr-14 text-sm text-slate-900" />
          <datalist id="catalog-categories">
            {CATALOG_CATEGORIES.map(({ label }) => <option key={label} value={label} />)}
          </datalist>
          <button type="submit" aria-label="Submit search" className="absolute inset-y-0 right-0 grid w-12 place-items-center text-[#165c56]"><Search size={20} /></button>
        </form>
        <div className="col-start-2 row-start-1 flex items-center gap-1 justify-self-end text-[#165c56] lg:col-start-3">
          <Link to={isAuthenticated ? '/account' : '/login'} aria-label={isAuthenticated ? 'Account' : 'Sign in'} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-[#edf5f1]"><User size={21} /></Link>
          <Link to="/cart" aria-label={`Cart, ${itemCount} items`} className="relative grid h-11 w-11 place-items-center rounded-xl hover:bg-[#edf5f1]">
            <ShoppingCart size={21} />
            {itemCount > 0 && <span className="absolute right-0 top-0 rounded-full bg-[#165c56] px-1.5 text-xs text-white">{itemCount}</span>}
          </Link>
          <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="store-navigation" onClick={() => { setMenuOpen(!menuOpen); setShopOpen(false); }} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-[#edf5f1] lg:hidden">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <nav id="store-navigation" aria-label="Main navigation" className={`col-span-full gap-1 border-t border-slate-100 pt-2 ${menuOpen ? 'grid' : 'hidden'} lg:flex lg:flex-wrap lg:justify-center lg:gap-7`}>
          {NAV_LINKS.map(({ path, label }) => {
            const link = (
              <NavLink end={path === '/'} to={path} onClick={() => { setMenuOpen(false); setShopOpen(false); }} className={({ isActive }) => `flex min-h-12 grow items-center border-b-2 px-3 text-base font-semibold lg:text-lg ${isActive ? 'border-[#165c56] text-[#123c36]' : 'border-transparent text-slate-700 hover:border-[#a6c3b8] hover:text-[#165c56]'}`}>
                {label}
              </NavLink>
            );

            if (path !== '/all-pills') return <div key={path}>{link}</div>;

            return (
              <div
                key={path}
                className="relative"
                onPointerEnter={(event) => { if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 1024px)').matches) setShopOpen(true); }}
                onPointerLeave={(event) => { if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) setShopOpen(false); }}
                onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setShopOpen(false); }}
                onKeyDown={(event) => {
                  if (event.key === 'Escape' && shopOpen) {
                    setShopOpen(false);
                    shopToggle.current?.focus();
                  }
                }}
              >
                <div className="flex items-center">
                  {link}
                  <button ref={shopToggle} type="button" aria-label="Shop categories" aria-expanded={shopOpen} aria-controls="shop-categories" onClick={() => setShopOpen(!shopOpen)} className="grid h-12 w-11 place-items-center text-[#165c56] hover:bg-[#edf5f1]">
                    <ChevronDown size={19} aria-hidden="true" className={shopOpen ? 'rotate-180' : undefined} />
                  </button>
                </div>
                <ul id="shop-categories" className={`${shopOpen ? 'grid' : 'hidden'} grid-cols-1 gap-1 bg-white p-2 sm:grid-cols-2 lg:absolute lg:left-1/2 lg:top-full lg:w-[46rem] lg:max-w-[75vw] lg:-translate-x-1/2 lg:gap-2 lg:rounded-b-xl lg:border lg:border-slate-200 lg:p-4 lg:shadow-lg`}>
                  {CATALOG_CATEGORIES.map((category) => (
                    <li key={category.path}>
                      <Link to={category.path} onClick={() => { setMenuOpen(false); setShopOpen(false); }} className="flex min-h-12 items-center rounded-lg px-4 py-2 text-lg font-semibold leading-snug text-[#123c36] hover:bg-[#edf5f1] hover:underline focus-visible:bg-[#edf5f1] lg:min-h-14">{category.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
