'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { sections } from '@/sections';

import { registerNavigator } from './navigate';

const ids = ['top', ...sections.map((s) => s.slug)];
// A section counts as current once its top passes this line (just under the top bar).
const LINE = 120;

const slugOf = (pathname: string) => pathname.split('/')[1] || 'top';

// Marks the header link of the section in view. Done on the DOM rather than through React
// state, so it follows the scroll without re-rendering, and the nav scrolls its own row (on
// phones it overflows sideways) to keep the active link in sight.
const markCurrent = (id: string) => {
  document
    .querySelectorAll<HTMLAnchorElement>('[data-nav-slug]')
    .forEach((link) => {
      const active = link.dataset.navSlug === id;
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');

      const nav = link.parentElement;
      if (active && nav && nav.scrollWidth > nav.clientWidth) {
        const navBox = nav.getBoundingClientRect();
        const linkBox = link.getBoundingClientRect();
        // Only scroll when the link is clipped, leaving it where it is otherwise
        if (linkBox.left < navBox.left || linkBox.right > navBox.right) {
          nav.scrollTo({
            left: nav.scrollLeft + (linkBox.left - navBox.left) - 16,
            behavior: 'instant',
          });
        }
      }
    });
};

// The whole page is rendered on every section route. The path decides where to scroll on
// navigation, and scrolling by hand rewrites the path to the section in view.
const SectionScroller = () => {
  const pathname = usePathname();
  const first = useRef(true);
  // Section the URL last showed because of scrolling.
  const synced = useRef(slugOf(pathname));
  // Paths written by scrolling. The router reports them back late (and batched), so the
  // effect must not treat them as navigation and scroll back.
  const written = useRef(new Set<string>());
  // True while a navigation-driven smooth scroll runs, so the scroll handler stays quiet.
  const locked = useRef(false);
  const release = useRef(0);
  const forget = useRef(0);

  const scrollTo = (id: string) => {
    const instant =
      first.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    first.current = false;

    const target = document.getElementById(id);
    if (!target) return window.scrollTo({ top: 0 });

    locked.current = !instant;
    target.scrollIntoView({ behavior: instant ? 'instant' : 'smooth' });
    // Backstop for when no scroll happens (already in place), so the lock can't stick.
    window.clearTimeout(release.current);
    release.current = window.setTimeout(() => (locked.current = false), 1500);
  };

  // Path changes that didn't come from a click or from scrolling: first load, back, forward.
  useEffect(() => {
    const id = slugOf(pathname);
    if (!first.current && written.current.has(id)) {
      written.current.clear();
      return;
    }
    written.current.clear();
    synced.current = id;
    markCurrent(id);
    scrollTo(id);
  }, [pathname]);

  // Link clicks: change the URL and scroll in the same tick.
  useEffect(() => {
    registerNavigator((id) => {
      written.current.add(id);
      window.clearTimeout(forget.current);
      forget.current = window.setTimeout(() => written.current.clear(), 500);
      markCurrent(id);
      if (id !== synced.current) {
        synced.current = id;
        window.history.pushState(null, '', id === 'top' ? '/' : `/${id}`);
      }
      scrollTo(id);
    });
    return () => registerNavigator(null);
  }, []);

  useEffect(() => {
    let frame = 0;
    let unlock = 0;

    const update = () => {
      frame = 0;
      if (locked.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= LINE) current = id;
      }
      if (atBottom) current = ids[ids.length - 1];

      if (current === synced.current) return;
      synced.current = current;
      markCurrent(current);
      written.current.add(current);
      window.clearTimeout(forget.current);
      forget.current = window.setTimeout(() => written.current.clear(), 500);
      window.history.replaceState(
        window.history.state,
        '',
        current === 'top' ? '/' : `/${current}`,
      );
    };

    const onScroll = () => {
      if (locked.current) {
        // Release once the smooth scroll settles (a quiet gap in scroll events).
        window.clearTimeout(unlock);
        unlock = window.setTimeout(() => (locked.current = false), 150);
        return;
      }
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      window.clearTimeout(unlock);
      window.clearTimeout(forget.current);
      window.clearTimeout(release.current);
    };
  }, []);

  return null;
};

export default SectionScroller;
