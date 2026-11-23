'use client';

import { useRef } from 'react';

import usePointerDrift from '@/hooks/usePointerDrift';

import styles from './GradientWord.module.scss';

// A word in the page gradient that drifts with the mouse, like the avatar, over a warm
// glow. The glow is a blurred copy behind the word, hidden from assistive tech so the
// word is read once.
const GradientWord = ({ children }: { children: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  usePointerDrift(ref);

  return (
    <span ref={ref} className={styles.word}>
      <span className={styles.glow} aria-hidden="true">
        {children}
      </span>
      <span className={styles.text}>{children}</span>
    </span>
  );
};

export default GradientWord;
