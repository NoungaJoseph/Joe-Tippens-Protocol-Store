import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import type { Product } from '../types';

export default function FeaturedCarousel({ products }: { products: Product[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const moveTo = (index: number) => {
    const next = (index + products.length) % products.length;
    const item = track.current?.children[next] as HTMLElement | undefined;
    if (item && track.current) track.current.scrollTo({ left: item.offsetLeft - track.current.offsetLeft, behavior: 'smooth' });
    setActive(next);
  };

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches || products.length < 2) return;
    const timer = window.setInterval(() => moveTo(active + 1), 5500);
    return () => window.clearInterval(timer);
  }, [active, paused, products.length]);

  if (!products.length) return null;
  return <section className="bg-[#f6f7f2] py-12 lg:py-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-7 flex items-end justify-between gap-4"><div><span className="premium-kicker">HANDPICKED FOR YOU</span><h2 className="mt-2 font-serif text-3xl font-bold text-[#123c36] sm:text-4xl">Featured Products</h2><p className="mt-2 text-slate-600">Browse our highlighted products.</p></div><div className="flex gap-2"><button onClick={() => moveTo(active - 1)} aria-label="Previous product" className="carousel-arrow"><ArrowLeft size={20}/></button><button onClick={() => moveTo(active + 1)} aria-label="Next product" className="carousel-arrow"><ArrowRight size={20}/></button></div></div>
      <ul ref={track} className="carousel-track" onTouchStart={() => setPaused(true)} onScroll={() => { const items = Array.from(track.current?.children || []) as HTMLElement[]; if (track.current && items.length) { const left = track.current.scrollLeft; const nearest = items.reduce((best, item, index) => Math.abs(item.offsetLeft - track.current!.offsetLeft - left) < Math.abs(items[best].offsetLeft - track.current!.offsetLeft - left) ? index : best, 0); setActive(nearest); } }}>
        {products.map((product) => <li className="product-slide" key={product.id}><ProductCard product={product}/></li>)}
      </ul>
      <div className="mt-6 text-right"><Link to="/all-pills" className="text-sm font-bold text-[#165c56] hover:underline">Browse all products →</Link></div>
    </div>
  </section>;
}
