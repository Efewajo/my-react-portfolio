import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../motion/gsap';

/** Phrases that roll through a slot like a mechanical counter. */
export default function RollingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % words.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [words]);

  return (
    <>
      <span aria-hidden="true" className="grid overflow-hidden text-mark">
        {words.map((word, i) => {
          const last = (index + words.length - 1) % words.length;
          const place = i === index ? 'translate-y-0' : i === last ? '-translate-y-full' : 'translate-y-full';
          const moving = i === index || i === last;
          return (
            <span key={word} className={`col-start-1 row-start-1 ${place} ${moving ? 'transition-transform duration-700 ease-smooth' : 'invisible'}`}>
              {word}
            </span>
          );
        })}
      </span>
      <span className="sr-only">{words.join(', ')}</span>
    </>
  );
}
