/** GSAP is loaded after the page appears, and never for visitors who prefer reduced motion. */
async function load() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
}

export type GsapKit = Awaited<ReturnType<typeof load>>;

let kit: Promise<GsapKit> | undefined;

export const loadGsap = () => (kit ??= load());

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Runs a GSAP setup from an effect and undoes it on cleanup.
 * `onSkip` runs instead when motion is reduced or GSAP can't load.
 */
export function withGsap(setup: (kit: GsapKit) => (() => void) | void, onSkip?: () => void) {
  if (prefersReducedMotion()) {
    onSkip?.();
    return () => {};
  }
  let cancelled = false;
  let context: gsap.Context | undefined;
  loadGsap()
    .then(loaded => {
      if (!cancelled) context = loaded.gsap.context(() => setup(loaded));
    })
    .catch(() => onSkip?.());
  return () => {
    cancelled = true;
    context?.revert();
  };
}
