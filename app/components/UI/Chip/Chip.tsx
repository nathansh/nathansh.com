import clsx from 'clsx';
import type { IconType } from 'react-icons';

import styles from './Chip.module.scss';

type ChipProps = {
  name: string;
  icon: IconType;
  // lead chips take the gradient: the page's differentiator (agentic tooling)
  lead?: boolean;
};

// A list item, so it sits in a <ul>. One line high: 28px, a half tile.
const Chip = ({ name, icon: Icon, lead }: ChipProps) => {
  return (
    <li className={clsx(styles.chip, { [styles.lead]: lead })}>
      <Icon className={styles.icon} aria-hidden="true" />
      {name}
    </li>
  );
};

export default Chip;
