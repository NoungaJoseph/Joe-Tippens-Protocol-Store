import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import photo from '../assets/images/about-bg.jpg';

export default function HeroBanner() {
  return (
    <section className="w-full bg-[#123c36]">
      <div className="grid lg:grid-cols-2">
        <div className="w-full max-w-[40rem] self-center justify-self-end px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <h1 className="max-w-xl font-serif text-4xl font-bold leading-[1.12] text-white sm:text-5xl xl:text-6xl">
            Explore the Pure Protocol catalog
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-[#deebe6] sm:text-lg">
            Browse products by category, check product details, or contact support for help with an order.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link to="/all-pills" className="inline-flex items-center gap-2 rounded-lg bg-[#f3dfb6] px-5 py-3 font-semibold text-[#123c36] hover:bg-[#fff0d1]">
              Browse products <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="font-semibold text-white underline underline-offset-4">Contact support</Link>
          </div>
        </div>
        <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[27rem]">
          <img src={photo} alt="" width="2000" height="1321" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
