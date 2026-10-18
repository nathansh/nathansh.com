'use client';

import { useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';

import styles from './Avatar.module.scss';

// Halftone grid: one dot per cell on a 45 degree lattice, in CSS pixels
const CELL = 1.8;

// Draws the photo as dark dots whose size follows its shadows, over the gradient that
// sits behind the canvas, so light areas let the colour through and dark ones fill in.
// Returns false when it could not draw (not laid out yet, or the photo has no pixels), so
// the caller never swaps the photo out for an empty canvas.
const drawHalftone = (
  canvas: HTMLCanvasElement,
  photo: HTMLImageElement,
): boolean => {
  const size = canvas.clientWidth;
  if (!size || !photo.complete || !photo.naturalWidth) return false;

  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const px = Math.round(size * dpr);
  canvas.width = px;
  canvas.height = px;

  // Square crop around the face, then read its brightness
  const probe = document.createElement('canvas');
  probe.width = px;
  probe.height = px;
  const pctx = probe.getContext('2d', { willReadFrequently: true });
  const ctx = canvas.getContext('2d');
  if (!pctx || !ctx) return false;

  const crop = Math.min(photo.naturalWidth, photo.naturalHeight) * 0.9;
  const sx = (photo.naturalWidth - crop) / 2;
  const sy = (photo.naturalHeight - crop) * 0.2;
  pctx.drawImage(photo, sx, sy, crop, crop, 0, 0, px, px);
  const { data } = pctx.getImageData(0, 0, px, px);

  const lumaAt = (i: number) =>
    (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;

  // Auto levels: stretch the 5th to 95th percentile of brightness to the full range, so
  // a mostly mid-tone photo still gives the dots plenty to work with
  const all: number[] = [];
  for (let i = 0; i < data.length; i += 4) all.push(lumaAt(i));
  all.sort((a, b) => a - b);
  const lo = all[Math.floor(all.length * 0.05)];
  const hi = all[Math.floor(all.length * 0.95)];
  const span = Math.max(0.05, hi - lo);

  const luma = (x: number, y: number) => {
    const ix = Math.max(0, Math.min(px - 1, Math.round(x)));
    const iy = Math.max(0, Math.min(px - 1, Math.round(y)));
    const l = lumaAt((iy * px + ix) * 4);
    return Math.max(0, Math.min(1, (l - lo) / span));
  };

  ctx.clearRect(0, 0, px, px);
  // a deep violet, not black: multiplied into the gradient (see .dots) it reads as a darker
  // shade of the colour behind it
  ctx.fillStyle = '#2a0b45';

  const cell = CELL * dpr;
  const diag = Math.ceil(px * Math.SQRT2);
  const cos = Math.SQRT1_2;
  const sin = Math.SQRT1_2;
  const mid = px / 2;

  for (let gy = -diag / 2; gy < diag / 2; gy += cell) {
    for (let gx = -diag / 2; gx < diag / 2; gx += cell) {
      // rotate the lattice 45 degrees about the centre
      const x = mid + gx * cos - gy * sin;
      const y = mid + gx * sin + gy * cos;
      if (x < -cell || y < -cell || x > px + cell || y > px + cell) continue;

      // dark areas get big dots, light areas let the gradient through
      // (the exponent lightens mid-tones, so skin stays colour and shadows stay dark)
      const dark = Math.pow(1 - luma(x, y), 1.3);
      const r = cell * 0.78 * Math.sqrt(dark);
      if (r < 0.3) continue;

      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return true;
};

// An updated take on the old avatar: a duotone halftone of the photo on a gradient, with a
// second outline square behind it, and the layers drift against each other as the mouse
// moves. The position goes to CSS variables once per frame instead of through React
// state. Mouse only, and still for reduced motion.
const Avatar = () => {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  const paintDots = useCallback(() => {
    const canvas = canvasRef.current;
    const photo = photoRef.current;
    if (!canvas || !photo) return;
    if (drawHalftone(canvas, photo)) {
      ref.current?.setAttribute('data-ready', 'true');
    } else {
      // keep (or bring back) the plain photo rather than an empty canvas
      ref.current?.removeAttribute('data-ready');
    }
  }, []);

  // Draw once there is a layout and a decoded photo, and again whenever the frame changes
  // size (the breakpoint change, browser zoom, another display's pixel density). Done
  // from here as well as from the image's load event, because the photo can finish loading
  // before React has attached that handler.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let frame = 0;
    const redraw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paintDots);
    };

    redraw();
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    window.addEventListener('resize', redraw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', redraw);
    };
  }, [paintDots]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canHover = matchMedia('(hover: hover) and (pointer: fine)');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!canHover.matches || reduceMotion.matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      el.style.setProperty('--ax', x.toFixed(3));
      el.style.setProperty('--ay', y.toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      // -1 to 1 from the middle of the window
      x = (event.clientX / window.innerWidth - 0.5) * 2;
      y = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={ref} className={styles.avatar}>
      <div className={styles.tilt}>
        <span className={styles.drop} aria-hidden="true" />
        <div className={styles.frame}>
          <span className={styles.wash} aria-hidden="true" />
          {/* The photo itself: the visible fallback until the dots are drawn, and the
            alt text and source for them after */}
          <Image
            ref={photoRef}
            src="/photo.jpg"
            alt="Nathan Shubert-Harbison"
            width={300}
            height={360}
            unoptimized
            className={styles.photo}
            priority
            onLoad={paintDots}
          />
          <canvas ref={canvasRef} className={styles.dots} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

export default Avatar;
