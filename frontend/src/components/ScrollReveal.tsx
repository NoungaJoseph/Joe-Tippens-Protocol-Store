import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTOR = [
  'main section',
  'main article',
  'main [data-scroll-reveal]',
].join(',');

const ScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));

    elements.forEach((element, index) => {
      if (element.dataset.revealReady === 'true') return;
      element.dataset.revealReady = 'true';
      element.classList.add('scroll-reveal');
      element.classList.add(index % 3 === 1 ? 'scroll-reveal-left' : index % 3 === 2 ? 'scroll-reveal-right' : 'scroll-reveal-up');
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
};

export default ScrollReveal;
