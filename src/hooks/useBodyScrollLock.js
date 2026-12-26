import { useEffect } from 'react';

let activeLocks = 0;
let previousOverflow = '';

/**
 * Safely locks background body scrolling while a modal/lightbox is open.
 * Uses a module-level counter so overlapping modals never unlock prematurely.
 */
export function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked || typeof document === 'undefined') return undefined;

    if (activeLocks === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    activeLocks += 1;

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      if (activeLocks === 0) {
        document.body.style.overflow = previousOverflow;
      }
    };
  }, [locked]);
}
