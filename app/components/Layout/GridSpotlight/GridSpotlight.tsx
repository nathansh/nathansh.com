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
    let x = 0;
    let y = 0;

    // The grid scrolls with the page but this overlay is fixed, so the scroll offset
    // shifts its lines to stay on the page's
    const paint = () => {
      frame = 0;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      el.style.setProperty('--sy', `${window.scrollY}px`);
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      x = event.clientX;
      y = event.clientY;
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
