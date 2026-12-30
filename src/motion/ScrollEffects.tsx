import { useEffect } from 'react';

/** Plays the entrance of every [data-reveal] element once, when it scrolls into view. */
export default function ScrollEffects() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries
          .filter(entry => entry.isIntersecting)
          .forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            el.style.setProperty('--delay', `${i * 0.08}s`);
            el.setAttribute('data-shown', '');
            observer.unobserve(el);
          });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
