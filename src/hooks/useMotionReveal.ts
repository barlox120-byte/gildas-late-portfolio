import { type RefObject, useEffect, useState } from 'react';

interface UseMotionRevealOptions {
  threshold?: number;
  rootMargin?: string;
}

/**
 * Triggers a one-shot reveal boolean when an element enters the viewport,
 * immediately revealing if prefers-reduced-motion is enabled or IntersectionObserver is unavailable.
 */
export function useMotionReveal(
  ref: RefObject<HTMLElement | null>,
  options: UseMotionRevealOptions = {}
): boolean {
  const { threshold = 0.08, rootMargin = '0px 0px -8% 0px' } = options;
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
      const id = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin]);

  return revealed;
}
