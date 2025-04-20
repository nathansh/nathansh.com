import { IconType } from 'react-icons/lib';
import clsx from 'clsx';
import styles from './Badge.module.scss';

interface BadgeProps {
  icon: IconType;
  label?: string;
  children?: React.ReactNode;
  className?: string;
}

const Badge = ({ icon: Icon, label, className, children }: BadgeProps) => {
  return (
    <div className={clsx(styles.badge, className)}>
      <Icon className={styles.icon} />
      <span>
        {label}
        {children}
      </span>
    </div>
  );
};

export default Badge;
