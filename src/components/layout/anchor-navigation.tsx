'use client';
import { useEffect } from 'react';
import { navigateAnchor } from '@/lib/navigate-anchor';

/** Keep every anchor reachable at the viewport top, including the last section. */
export function AnchorNavigation() {
  useEffect(() => {
    let disposed = false,
      frame = 0;
    const contact = document.getElementById('contato');
    const footer = document.querySelector<HTMLElement>('.footer');
    const fitFooter = () => {
      if (!contact || !footer) return;
      footer.style.setProperty(
        '--anchor-footer-min-height',
        `${Math.max(0, window.innerHeight - contact.getBoundingClientRect().height)}px`,
      );
    };
    const restore = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!disposed && location.hash)
          navigateAnchor(location.hash, false, 'instant', false);
      });
    };
    fitFooter();
    const observer = new ResizeObserver(fitFooter);
    if (contact) observer.observe(contact);
    void document.fonts.ready.then(() => {
      if (disposed) return;
      fitFooter();
      restore();
    });
    window.addEventListener('resize', fitFooter);
    window.addEventListener('popstate', restore);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      footer?.style.removeProperty('--anchor-footer-min-height');
      window.removeEventListener('resize', fitFooter);
      window.removeEventListener('popstate', restore);
    };
  }, []);
  return null;
}
