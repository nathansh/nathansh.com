'use client';

import { useEffect, useRef, useState } from 'react';

import styles from './CopyButton.module.scss';

const CopyButton = ({ text }: { text: string }) => {
  const [label, setLabel] = useState('copy');

  const reset = useRef(0);

  useEffect(() => () => window.clearTimeout(reset.current), []);

  // A second click restarts the countdown, so the label is not reset early
  const flash = (next: string) => {
    setLabel(next);
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => setLabel('copy'), 1600);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      flash('copied');
    } catch {
      flash('failed');
    }
  };

  return (
    <>
      <button
        type="button"
        className={styles.button}
        aria-label={`Copy ${text}`}
        onClick={copy}
      >
        {label}
      </button>
      <span role="status" className={styles.announce}>
        {label === 'copied' ? 'Email address copied' : ''}
      </span>
    </>
  );
};

export default CopyButton;
