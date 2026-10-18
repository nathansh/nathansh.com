import clsx from 'clsx';
import type { IconType } from 'react-icons';

import styles from './Chip.module.scss';
import { brandColors } from './brandColors';

type ChipProps = {
  name: string;
  icon: IconType;
  // lead chips take the gradient: the page's differentiator (agentic tooling)
  lead?: boolean;
};

// A list item in a <ul>. The item is a 28px cell, so a row of chips, wrapped or not, is
// always a whole number of lines tall; the visible chip is 24px inside it.
const Chip = ({ name, icon: Icon, lead }: ChipProps) => {
  const brand = brandColors[name];

  return (
    <li className={styles.cell}>
      <span
        className={clsx(styles.chip, { [styles.lead]: lead })}
        data-edge=""
        style={
          brand ? ({ '--brand': brand } as React.CSSProperties) : undefined
        }
      >
        <Icon className={styles.icon} aria-hidden="true" />
        {name}
      </span>
    </li>
  );
};

export default Chip;
