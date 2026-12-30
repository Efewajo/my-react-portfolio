import { useEffect, useRef } from 'react';

/**
 * The live wire down the left of the page. Its tip follows the scroll, switches on
 * each [data-node] marker as it passes, and ends in the contact block.
 */
export default function SignalWire() {
  const wireRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const view = window.innerHeight;
      const left = document.documentElement.scrollHeight - view - window.scrollY;
      // The tip sits 60% down the screen, then runs to the bottom over the last stretch
      const tip = view * (1 - 0.4 * Math.min(1, left / (view * 0.6)));
      const wire = wireRef.current!.getBoundingClientRect();
      const reach = Math.min(1, Math.max(0, (tip - wire.top) / wire.height));
      liveRef.current!.style.transform = `scaleY(${reach})`;
      document.querySelectorAll('[data-node]').forEach(node => {
        node.toggleAttribute('data-live', node.getBoundingClientRect().top <= tip);
      });
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    const resize = new ResizeObserver(request);
    resize.observe(document.body);
    window.addEventListener('scroll', request, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', request);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      <div className="mx-auto h-full max-w-[82rem]">
        <div ref={wireRef} className="relative ml-5 h-full w-0.5 bg-line sm:ml-8">
          <div ref={liveRef} style={{ transform: 'scaleY(0)' }} className="absolute inset-y-0 -left-px w-1 origin-top bg-signal" />
        </div>
      </div>
    </div>
  );
}
