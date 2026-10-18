'use client';

import { useEffect, useRef } from 'react';

import styles from './GridSpotlight.module.scss';

// A second copy of the page's background grid, brighter and tinted, that is only visible
// in a soft circle around the mouse. It sits behind the content, so it shows through
// the glass surfaces rather than over the text. Mouse only, and off for reduced motion.
const GridSpotlight = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canHover = matchMedia('(hover: hover) and (pointer: fine)');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!canHover.matches || reduceMotion.matches) return;

    let frame = 0;
    let clientX = 0;
    let clientY = 0;

    // The layer scrolls with the page, so the only thing a script has to supply is where
    // the pointer is in the document: its position in the window plus the scroll offset.
    // Scrolling moves the document under a still pointer, so scroll repaints too.
    const paint = () => {
      frame = 0;
      el.style.setProperty('--mx', `${clientX + window.scrollX}px`);
      el.style.setProperty('--my', `${clientY + window.scrollY}px`);
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      // Boxes that light their edge near the pointer (the chips) get the pointer's position
      // inside themselves, for their gradient border to follow
      if (event.target instanceof Element) {
        const edge = event.target.closest<HTMLElement>('[data-edge]');
        if (edge) {
          const box = edge.getBoundingClientRect();
          edge.style.setProperty('--ex', `${event.clientX - box.left}px`);
          edge.style.setProperty('--ey', `${event.clientY - box.top}px`);
        }
      }
      clientX = event.clientX;
      clientY = event.clientY;
      el.dataset.on = 'true';
      queue();
    };

    const onLeave = () => {
      el.dataset.on = 'false';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', queue, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', queue);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <div ref={ref} className={styles.spot} aria-hidden="true" />;
};

export default GridSpotlight;
