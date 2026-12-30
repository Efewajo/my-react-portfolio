import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { prefersReducedMotion } from '../motion/gsap';

const pins = [82, 96, 110, 124, 138, 152];

/** Simplified drawing of the RFID Access Gate project. Presenting the card releases the door. */
export default function AccessGateDrawing() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Plays once by itself when it first comes into view
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => setOpen(true), 2300);
      },
      { threshold: 0.6 },
    );
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <figure ref={ref}>
      <svg
        viewBox="0 0 440 372"
        role="img"
        aria-label="Line drawing of an RC522 card reader wired to an ESP32, which controls a 12V magnetic lock on a door"
        className={`sketch block w-full ${open ? 'gate-open' : ''}`}
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="2"
      >
        {/* Floor */}
        <path pathLength="1" style={{ '--d': 0.00 } as CSSProperties} d="M0 350H440" />
        <path pathLength="1" style={{ '--d': 0.05 } as CSSProperties} d="M12 366l14-16M52 366l14-16M92 366l14-16M132 366l14-16M172 366l14-16M212 366l14-16M252 366l14-16M292 366l14-16M332 366l14-16M372 366l14-16M412 366l14-16" strokeWidth="1" />

        {/* Door frame, leaf and lock */}
        <path pathLength="1" style={{ '--d': 0.10 } as CSSProperties} d="M270 350V60H410V350M280 350V70H400V350" />
        <g className="gate-door">
          <rect pathLength="1" style={{ '--d': 0.15 } as CSSProperties} x="280" y="70" width="120" height="280" fill="var(--color-paper)" />
          <rect pathLength="1" style={{ '--d': 0.20 } as CSSProperties} x="298" y="108" width="84" height="92" strokeWidth="1" />
          <rect pathLength="1" style={{ '--d': 0.25 } as CSSProperties} x="298" y="222" width="84" height="106" strokeWidth="1" />
          <path pathLength="1" style={{ '--d': 0.30 } as CSSProperties} d="M392 202v22" strokeWidth="4" />
        </g>
        <rect pathLength="1" style={{ '--d': 0.35 } as CSSProperties} className="gate-lock" x="342" y="70" width="58" height="16" />

        {/* Wiring */}
        <path pathLength="1" style={{ '--d': 0.40 } as CSSProperties} d="M140 235V170M190 100H232V32H371V70" />
        <g stroke="var(--color-signal)" strokeWidth="4">
          <path className="gate-signal" pathLength="1" d="M140 235V170" />
          <path className="gate-signal" pathLength="1" d="M190 100H232V32H371V70" />
        </g>

        {/* ESP32 */}
        <rect pathLength="1" style={{ '--d': 0.45 } as CSSProperties} x="90" y="70" width="100" height="100" fill="var(--color-paper)" />
        <rect pathLength="1" style={{ '--d': 0.50 } as CSSProperties} x="112" y="80" width="56" height="42" strokeWidth="1" />
        {pins.map(y => <path pathLength="1" style={{ '--d': 0.55 } as CSSProperties} key={y} d={`M84 ${y}h12M184 ${y}h12`} strokeWidth="1.5" />)}

        {/* RC522 reader */}
        <rect pathLength="1" style={{ '--d': 0.60 } as CSSProperties} x="105" y="235" width="70" height="74" fill="var(--color-paper)" />
        <rect pathLength="1" style={{ '--d': 0.65 } as CSSProperties} x="114" y="244" width="52" height="56" strokeWidth="1" />
        <rect pathLength="1" style={{ '--d': 0.70 } as CSSProperties} x="121" y="251" width="38" height="42" strokeWidth="1" />

        {/* ID card */}
        <g className="gate-card">
          <rect pathLength="1" style={{ '--d': 0.75 } as CSSProperties} x="10" y="251" width="64" height="42" rx="4" fill="var(--color-paper)" />
          <rect pathLength="1" style={{ '--d': 0.80 } as CSSProperties} x="17" y="259" width="15" height="18" strokeWidth="1" />
          <path pathLength="1" style={{ '--d': 0.85 } as CSSProperties} d="M39 263h27M39 271h20M17 285h49" strokeWidth="1" />
        </g>

        <g fill="var(--color-ink)" stroke="none" fontSize="17" fontWeight="500" textAnchor="middle">
          <text x="140" y="150">ESP32</text>
          <text x="140" y="331">RC522</text>
          <text x="42" y="331">ID card</text>
          <text x="302" y="22">12V maglock</text>
        </g>
      </svg>

      <figcaption className="flex flex-wrap items-center justify-between gap-4 mt-4">
        <div>
          <p className="font-medium">RFID Access Gate, simplified</p>
          <p className="text-base text-ink-soft" aria-live="polite">
            {open ? 'Card read. Magnet off, door free.' : 'Locked. Magnet on, door held.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(value => !value)}
          className="btn btn-line w-40"
        >
          {open ? 'Lock the door' : 'Present card'}
        </button>
      </figcaption>
    </figure>
  );
}
