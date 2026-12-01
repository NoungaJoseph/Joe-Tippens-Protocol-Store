import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductShelfProps {
  title: string;
  products: Product[];
  tinted?: boolean;
}

export default function ProductShelf({ title, products, tinted }: ProductShelfProps) {
  if (!products.length) return null;

  return (
    <section className={tinted ? 'bg-[#f6f7f2]' : 'bg-white'}>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-serif text-3xl font-bold text-[#123c36] sm:text-4xl">{title}</h2>
          <Link to="/all-pills" className="inline-flex items-center gap-2 text-sm font-semibold text-[#165c56] hover:underline">
            Browse catalog <ArrowRight size={16} aria-hidden="true" />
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
