import { useEffect, useState } from 'react';
import { ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/images/hero-winter-pharmacy.png';

const heroHeadlines = [
  ['Healthcare essentials,', 'made easier to find.'],
  ['A clearer way to', 'browse your options.'],
  ['Find what you need,', 'all in one place.'],
  ['Explore care with', 'confidence and clarity.'],
];

export default function HeroBanner() {
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setHeadlineIndex((current) => (current + 1) % heroHeadlines.length), 5200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <img
        src={heroImage}
        alt=""
        width="1920"
        height="832"
        fetchPriority="high"
        className="home-hero-image"
      />
      <div className="home-hero-shade" aria-hidden="true" />
      <div className="home-hero-content">
        <p className="home-hero-kicker"><span /> Thoughtful care starts here</p>
        <h1 id="home-hero-title" className="home-hero-title" aria-label={`${heroHeadlines[headlineIndex][0]} ${heroHeadlines[headlineIndex][1]}`}>
          {heroHeadlines[headlineIndex].map((phrase, index) => (
            <span key={`${headlineIndex}-${phrase}`} className={`home-hero-line home-hero-line-${index + 1} home-hero-line-cycle`}>
              {index === 1 ? <em>{phrase}</em> : phrase}
            </span>
          ))}
        </h1>
        <p className="home-hero-copy">
          Explore trusted healthcare products and helpful information, all in one place.
        </p>
        <div className="home-hero-actions">
          <Link to="/all-pills" className="home-hero-primary">Explore the catalog <ArrowRight size={19} aria-hidden="true" /></Link>
          <Link to="/contact" className="home-hero-secondary">Talk to our team</Link>
        </div>
        <div className="home-hero-promises" aria-label="Store information">
          <span><ShieldCheck size={17} aria-hidden="true" /> Product details to review</span>
          <i aria-hidden="true" />
          <span><Truck size={17} aria-hidden="true" /> Order and delivery support</span>
        </div>
      </div>
      <div className="home-hero-stamp" aria-hidden="true"><span>PURE</span><strong>PROTOCOL</strong><small>CARE &amp; WELLNESS</small></div>
      <a className="home-hero-scroll" href="#home-content"><span /> Scroll to explore</a>
    </section>
  );
}
