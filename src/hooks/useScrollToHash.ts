import { useEffect } from 'react';

/**
 * Makes links like mattjscott.com/#projects work on first load. The browser
 * looks for the section before React has rendered it, finds nothing and gives
 * up, so we look again once it exists.
 */
export function useScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);
}
