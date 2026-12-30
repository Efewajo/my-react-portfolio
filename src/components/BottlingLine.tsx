import { useEffect, useId, useRef } from 'react';
import { withGsap } from '../motion/gsap';

const bottles = Array.from({ length: 28 }, (_, i) => -900 + i * 80);
const rollers = Array.from({ length: 31 }, (_, i) => i * 40);
const bottle = 'M-7 0V-16H7V0C7 14 19 18 19 34V84H-19V34C-19 18 -7 14 -7 0Z';

/** A conveyor that runs with the scroll: bottles go in empty and come out filled. Decorative. */
export default function BottlingLine() {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId();

  useEffect(
    () =>
      withGsap(({ gsap }) => {
        const svg = ref.current!;
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: svg, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
        });
        timeline.to(svg.querySelectorAll('[data-bottles]'), { x: 800 }, 0);
        svg.querySelectorAll('[data-roller]').forEach((roller, i) => {
          timeline.to(roller, { rotation: 2200, svgOrigin: `${rollers[i]} 148` }, 0);
        });
      }),
    [],
  );

  const row = (filled: boolean) => (
    <g data-bottles="">
      {bottles.map(x => (
        <g key={x} transform={`translate(${x} 48)`}>
          {filled && <path d="M-19 40H19V84H-19Z" fill="var(--color-signal)" stroke="none" />}
          <path d={bottle} />
          {filled && <path d="M-9 -16H9V-23H-9Z" fill="currentColor" />}
        </g>
      ))}
    </g>
  );

  return (
    <svg
      ref={ref}
      viewBox="0 0 1200 170"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="block h-40 w-full sm:h-48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <clipPath id={`${id}in`}><rect x="0" y="0" width="600" height="140" /></clipPath>
      <clipPath id={`${id}out`}><rect x="600" y="0" width="600" height="140" /></clipPath>
      <g clipPath={`url(#${id}in)`}>{row(false)}</g>
      <g clipPath={`url(#${id}out)`}>{row(true)}</g>

      <path d="M0 134H1200M0 162H1200" />
      {rollers.map(x => (
        <g key={x} data-roller="">
          <circle cx={x} cy="148" r="11" />
          <path d={`M${x - 11} 148H${x + 11}`} strokeWidth="1.5" />
        </g>
      ))}

      {/* Filling station */}
      <path d="M548 134V8H652V134Z" fill="var(--color-night)" />
      <path d="M548 34H652M564 21H596" />
      <circle cx="634" cy="21" r="5" fill="var(--color-signal)" stroke="none" />
      <path d="M572 52H628V112H572Z" strokeWidth="1.5" />
      <path d="M600 52V72M592 72H608L604 84H596Z" strokeWidth="1.5" />
    </svg>
  );
}
