import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
const stories = [
  { label: 'Choosing carefully', title: 'The right details make a difference.', text: 'Compare the product name, strength, and pack size before you order. Our guide shows you what to check.', image: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?auto=format&fit=crop&w=1600&q=85', alt: 'Pharmacist selecting a medicine box from a shelf', link: '/blog/16', action: 'Read the guide' },
  { label: 'Delivery journey', title: 'Keep up with every step of your order.', text: 'Find your order details, learn about shipping, and know where to go when you have a delivery question.', image: 'https://images.unsplash.com/photo-1758523670564-d1d6a734dc0b?auto=format&fit=crop&w=1600&q=85', alt: 'Customer receiving a package at the door', link: '/blog/18', action: 'Read the guide' },
  { label: 'Product information', title: 'Medicine choices deserve a closer look.', text: 'Browse clear product listings and check prescription requirements. For medical advice, speak with a qualified clinician.', image: 'https://images.unsplash.com/photo-1696861286643-341a8d7a79e9?auto=format&fit=crop&w=1600&q=85', alt: 'Medicine bottles on pharmacy shelves', link: '/all-pills', action: 'Browse the catalog' },
  { label: 'Research spotlight', title: 'New discoveries start with careful research.', text: 'Medical research continues to evolve. Learn how to assess a study before trusting a new treatment claim.', image: 'https://images.unsplash.com/photo-1576091160651-e028ca26a943?auto=format&fit=crop&w=1600&q=85', alt: 'Researcher preparing genetic samples in a laboratory', link: '/blog/17', action: 'Read the article' },
];

export default function CollectionCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const move = (step: number) => setActive((current) => (current + step + stories.length) % stories.length);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => move(1), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return <section className="story-section py-12 lg:py-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
    <div>
      <div className="mx-auto mb-7 flex max-w-7xl items-end justify-between gap-4 px-4 sm:px-6 lg:px-8"><div><span className="premium-kicker">STORIES & GUIDES</span><h2 className="mt-2 font-serif text-3xl font-bold text-[#123c36] sm:text-4xl">Here when you need us</h2></div><div className="flex gap-2"><button type="button" onClick={() => move(-1)} aria-label="Previous story" className="carousel-arrow"><ArrowLeft size={20}/></button><button type="button" onClick={() => move(1)} aria-label="Next story" className="carousel-arrow"><ArrowRight size={20}/></button></div></div>
      <div className="story-window" aria-roledescription="carousel" aria-label="Store stories" onTouchStart={(event) => { event.currentTarget.dataset.touchX = String(event.touches[0].clientX); setPaused(true); }} onTouchEnd={(event) => { const start = Number(event.currentTarget.dataset.touchX); const distance = event.changedTouches[0].clientX - start; if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1); setPaused(false); }}>
        <div className="story-track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {stories.map((story, index) => <article key={story.title} className="story-slide" aria-hidden={index !== active}><div className="story-photo"><img src={story.image} alt={story.alt} loading="lazy" /></div><div className="story-content"><span className="premium-kicker">{story.label}</span><h3 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#123c36] sm:text-4xl">{story.title}</h3><p className="mt-5 max-w-lg leading-7 text-slate-600">{story.text}</p><Link to={story.link} tabIndex={index === active ? 0 : -1} className="premium-button mt-7 inline-flex items-center gap-2 px-5 py-3">{story.action}<ArrowRight size={17} /></Link></div></article>)}
        </div>
      </div>
    </div>
  </section>;
}
