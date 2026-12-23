import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductShelfProps {
  title: string;
  products: Product[];
  tinted?: boolean;
}

export default function ProductShelf({ title, products, tinted }: ProductShelfProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const rotatingTitles = title === 'New Arrivals'
    ? ['New Arrivals', 'Just Landed', 'Fresh Finds']
    : [title];

  useEffect(() => {
    if (rotatingTitles.length < 2) return;
    const timer = window.setInterval(() => setTitleIndex((current) => (current + 1) % rotatingTitles.length), 3200);
    return () => window.clearInterval(timer);
  }, [title, rotatingTitles.length]);

  if (!products.length) return null;

  return (
    <section className={`arrival-section ${tinted ? 'arrival-section-tinted' : ''}`}>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="arrival-heading">
          <div><span className="premium-kicker">JUST LANDED</span><h2 className="arrival-title" aria-label={title}><span key={titleIndex} className="arrival-title-word">{rotatingTitles[titleIndex]}</span><span aria-hidden="true"> ✦</span></h2><p>Fresh finds from across the catalog, ready to explore.</p></div>
          <Link to="/all-pills" className="arrival-browse">
            Browse catalog <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}><ProductCard product={product} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
