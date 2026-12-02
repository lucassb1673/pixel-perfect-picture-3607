import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';

/** One observer for the studio and all demonstration routes; no animation library needed. */
export function PageMotion() {
  const { pathname } = useLocation();
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal, .demo-section, .arch-hero-heading, .restaurant-hero > div, .barber-hero-copy'));
    let observer: IntersectionObserver | undefined;
    if (!media.matches && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: '0px 0px -48px 0px' });
      elements.forEach(element => {
        element.classList.add('motion-reveal');
        observer?.observe(element);
      });
    }
    let frame = 0;
    const progress = document.querySelector<HTMLElement>('.reading-progress');
    const update = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const revealAll = () => { if (media.matches) elements.forEach(element => element.classList.add('visible')); };
    media.addEventListener('change', revealAll);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      media.removeEventListener('change', revealAll);
      elements.forEach(element => element.classList.remove('motion-reveal', 'visible'));
    };
  }, [pathname]);
  return <div className="reading-progress" aria-hidden="true"/>;
}
