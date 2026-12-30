import { useEffect, useRef } from 'react';
import { withGsap } from '../motion/gsap';

const blades = [0, 60, 120, 180, 240, 300];
const RING = 96;

/** One blade edge: from a corner of the six-sided opening out to the ring. */
const bladePath = (opening: number) =>
  `M${160 + opening * Math.tan(Math.PI / 6)} ${160 - opening}H${160 - Math.sqrt(RING ** 2 - opening ** 2)}`;

/** Front view of a camera lens. The aperture opens as it scrolls past. Decorative. */
export default function LensDrawing() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(
    () =>
      withGsap(({ gsap }) => {
        const svg = ref.current!;
        const paths = svg.querySelectorAll('path[data-blade]');
        const state = { opening: 6 };
        const draw = () => paths.forEach(path => path.setAttribute('d', bladePath(state.opening)));
        draw();
        gsap
          .timeline({ scrollTrigger: { trigger: svg, start: 'top 95%', end: 'bottom 25%', scrub: 0.8 } })
          .to(state, { opening: 74, ease: 'none', onUpdate: draw }, 0)
          .fromTo(svg.querySelector('g'), { rotation: -50, svgOrigin: '160 160' }, { rotation: 40, ease: 'none' }, 0);
      }),
    [],
  );

  return (
    <svg ref={ref} viewBox="0 0 320 320" aria-hidden="true" className="w-full" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="160" cy="160" r="156" opacity="0.35" />
      <circle cx="160" cy="160" r="138" strokeWidth="2.5" />
      <circle cx="160" cy="160" r="120" opacity="0.6" />
      <circle cx="160" cy="160" r={RING} strokeWidth="2.5" />
      <g>
        {blades.map(angle => (
          <path key={angle} data-blade="" d={bladePath(40)} transform={`rotate(${angle} 160 160)`} />
        ))}
      </g>
    </svg>
  );
}
