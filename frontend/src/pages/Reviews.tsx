import { Link } from 'react-router-dom';
import useSEO from '../utils/useSEO';

export default function Reviews() {
  useSEO({ title: 'Customer reviews | Pure Protocol', canonical: '/reviews' });

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="font-serif text-4xl font-bold text-[#123c36]">Customer reviews</h1>
      <p className="mt-4 text-slate-700">There are no verified reviews to display yet.</p>
      <Link to="/contact" className="mt-6 inline-block font-semibold text-[#165c56] underline">Contact support</Link>
    </section>
  );
}
