import clsx from 'clsx';

import styles from './BadgePool.module.scss';

interface BadgePoolProps {
  children: React.ReactNode;
  className?: string;
}

const BadgePool = ({ children, className }: BadgePoolProps) => {
  return <div className={clsx(styles.badgePool, className)}>{children}</div>;
};

export default BadgePool;
