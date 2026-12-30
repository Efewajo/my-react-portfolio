import { useEffect, useState } from 'react';
import { CV_URL, navLinks } from '../data';

/** Full-width bar over the intro that shrinks into a floating pill once you scroll. */
export default function TopBar() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const update = () => {
      setCompact(window.scrollY > 72);
      const passed = navLinks.filter(([href]) => {
        const section = document.getElementById(href.slice(1));
        return section && section.getBoundingClientRect().top < window.innerHeight * 0.4;
      });
      setActive(passed[passed.length - 1]?.[0] ?? '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const solid = compact || menuOpen;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 [view-transition-name:topbar]">
      <div
        className={`pointer-events-auto mx-auto flex h-14 items-center justify-between gap-4 rounded-full border pl-5 pr-2 transition-all duration-700 ease-smooth ${
          solid ? 'max-w-[62rem] border-white/70 bg-white/95 shadow-float backdrop-blur-xl' : 'max-w-[82rem] border-transparent'
        }`}
      >
        <a href="#top" className="whitespace-nowrap text-[0.9375rem] font-semibold tracking-tight">
          Isaac Onodjaefe-Wanogho
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 text-[0.9375rem] lg:flex">
          {navLinks.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? 'true' : undefined}
              className="whitespace-nowrap rounded-full px-3.5 py-2 transition-colors duration-500 ease-smooth hover:bg-ink/10 aria-[current]:bg-ink aria-[current]:text-white"
            >
              {label}
            </a>
          ))}
          <a href={CV_URL} className="btn btn-solid ml-2 !min-h-10 !px-5">Download CV</a>
        </nav>
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(value => !value)}
          className="btn btn-line !min-h-11 !px-5 lg:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        inert={!menuOpen}
        className={`mt-2 max-h-[calc(100dvh-6rem)] origin-top overflow-y-auto rounded-[28px] bg-white p-3 shadow-float transition-all duration-500 ease-smooth lg:hidden ${
          menuOpen ? 'pointer-events-auto visible' : 'invisible -translate-y-4 scale-95 opacity-0'
        }`}
      >
        {navLinks.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block rounded-2xl px-4 py-2.5 text-lg active:bg-paper">
            {label}
          </a>
        ))}
        <a href={CV_URL} onClick={() => setMenuOpen(false)} className="btn btn-solid mt-2 w-full">Download CV</a>
      </nav>
    </header>
  );
}
