'use client';

import { useState } from 'react';
import clsx from 'clsx';

import styles from './CodePad.module.scss';

type CodeLinesProps = {
  // Highlighted on the server, one node per line
  lines: React.ReactNode[];
  // 1-based line the caret sits at the end of
  caretLine: number;
};

// The line under the mouse is highlighted like the current line in an editor. The caret
// stays where it is. Touch and pen input are ignored.
const CodeLines = ({ lines, caretLine }: CodeLinesProps) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className={styles.code}
      data-snap
      onPointerLeave={() => setHovered(null)}
    >
      {lines.map((line, i) => (
        <div
          key={i}
          className={clsx(styles.line, { [styles.active]: i + 1 === hovered })}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setHovered(i + 1);
          }}
        >
          <span className={styles.lineNumber} aria-hidden="true">
            {i + 1}
          </span>
          <span>
            {line}
            {i + 1 === caretLine && (
              <span className={styles.caret} aria-hidden="true" />
            )}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CodeLines;
