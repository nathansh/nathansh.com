'use client';

import { useEffect } from 'react';

const TILE = 56;
const HALF = TILE / 2;
const SHELL_WIDTH = 1121;

// Three jobs, all so the content lines up with the background grid:
// 1. Put the first vertical grid line exactly on the shell's left edge (--gx).
// 2. Round every ruled band ([data-snap]) up to a multiple of the tile, so its bottom
//    rule lands on a horizontal grid line. data-snap="28" rounds to a half tile
//    instead. Children are measured before their parents.
// 3. Centre the text in each [data-rhythm] row in whole half-tiles, so its baselines
//    stay on the 28px baseline grid (see baseline-shift in style/variables.scss).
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
      const rows = Array.from(
        shell.querySelectorAll<HTMLElement>('[data-rhythm]'),
      );

      bands.forEach((band) => {
        band.style.minHeight = '';
      });
      rows.forEach((row) => {
        row.style.paddingTop = '';
        row.style.removeProperty('--pt');
      });

      // Natural content height of each rhythm row (less its 1px bottom rule), measured
      // before it is snapped. Children can sit side by side or stacked, so measuring the
      // row is more reliable than measuring its children.
      const blocks = new Map<HTMLElement, number>();

      bands.forEach((band) => {
        const unit = Number(band.dataset.snap) || TILE;
        const { height } = band.getBoundingClientRect();

        if (band.hasAttribute('data-rhythm')) blocks.set(band, height - 1);
        band.style.minHeight = `${Math.ceil((height - 0.5) / unit) * unit}px`;
      });

      // Centre each block in its band (less the rule) in half-tile steps. Rows marked
      // data-rhythm="top" keep the padding their stylesheet gives them instead, so
      // anything positioned against the first line of text (the timeline dots) sits
      // the same distance from the top of every row, however tall the row is.
      rows.forEach((row) => {
        if (row.dataset.rhythm === 'top') {
          row.style.setProperty('--pt', getComputedStyle(row).paddingTop);
          return;
        }

        const { height } = row.getBoundingClientRect();
        const offset = Math.max(
          0,
          Math.round((height - 1 - (blocks.get(row) ?? 0)) / 2 / HALF) * HALF,
        );

        row.style.paddingTop = `${offset}px`;
        row.style.setProperty('--pt', `${offset}px`);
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
