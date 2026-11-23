'use client';

import { useEffect, useRef } from 'react';

import styles from './Timeline.module.scss';

// Where the reading line sits, as a share of the viewport height
const READ_LINE = 0.5;

// The dot's centre, from the top of its entry (see .dot)
const DOT_CENTRE = 50;

// Colours the timeline's rail as the page scrolls: a gradient fill runs from the first
// dot down to the reading line. Each entry whose dot the fill has passed is marked lit,
// and every entry is told where its dot sits on the rail, so a lit dot matches the
// line's colour there. The entries stay server-rendered; this only measures them and
// writes CSS variables and a data attribute, once per frame. With no script the rail
// stays grey, as before.
const TimelineRail = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = ref.current;
    const fill = fillRef.current;
    if (!wrap || !fill) return;
    const entries = Array.from(
      wrap.querySelectorAll<HTMLElement>(':scope > ul > li'),
    );
    if (!entries.length) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const wrapTop = wrap.getBoundingClientRect().top;
      const tops = entries.map((entry) => entry.getBoundingClientRect().top);
      const start = tops[0] + DOT_CENTRE;
      const end = tops[tops.length - 1] + DOT_CENTRE;
      const line = window.innerHeight * READ_LINE;

      fill.style.top = `${start - wrapTop}px`;
      fill.style.height = `${end - start}px`;
      const progress = Math.max(0, Math.min(1, (line - start) / (end - start)));
      fill.style.setProperty('--fill', progress.toFixed(4));

      entries.forEach((entry, i) => {
        entry.toggleAttribute('data-lit', tops[i] + DOT_CENTRE <= line);
        // how far down the rail this dot sits, so it can take the rail's colour there
        const at = (tops[i] + DOT_CENTRE - start) / (end - start);
        entry.style.setProperty('--at', at.toFixed(4));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(wrap);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={styles.rail}>
      {children}
      <span ref={fillRef} className={styles.fill} aria-hidden="true" />
    </div>
  );
};

export default TimelineRail;
