'use client';

import { useState } from 'react';

import styles from './CopyButton.module.scss';

const CopyButton = ({ text }: { text: string }) => {
  const [label, setLabel] = useState('copy');

  const flash = (next: string) => {
    setLabel(next);
    setTimeout(() => setLabel('copy'), 1600);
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
