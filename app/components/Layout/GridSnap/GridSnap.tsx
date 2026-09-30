'use client';

import { useEffect } from 'react';

const TILE = 56;
const SHELL_WIDTH = 1121;

// Two jobs, both so the content lines up with the background grid:
// 1. Put the first vertical grid line exactly on the shell's left edge (--gx).
// 2. Round every ruled band ([data-snap]) up to a multiple of the tile, so its bottom
//    rule lands on a horizontal grid line. Children are measured before their parents.
const GridSnap = () => {
  useEffect(() => {
    const shell = document.querySelector<HTMLElement>('[data-grid-shell]');
    if (!shell) return;

    let frame = 0;

    const align = () => {
      const width = document.documentElement.clientWidth;
      const left =
        width > SHELL_WIDTH ? Math.floor((width - SHELL_WIDTH) / 2) : 0;
      shell.style.marginLeft = `${left}px`;
      document.body.style.setProperty('--gx', `${left % TILE}px`);
    };

    const snap = () => {
      const bands = Array.from(
        shell.querySelectorAll<HTMLElement>('[data-snap]'),
      ).reverse();

      bands.forEach((band) => {
        band.style.minHeight = '';
      });

      bands.forEach((band) => {
        const { height } = band.getBoundingClientRect();
        band.style.minHeight = `${Math.ceil((height - 0.5) / TILE) * TILE}px`;
      });
    };

    const run = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        align();
        snap();
      });
    };

    run();
    window.addEventListener('resize', run);
    document.fonts?.ready.then(run);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', run);
    };
  }, []);

  return null;
};

export default GridSnap;
