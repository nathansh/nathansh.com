import styles from './Avatar.module.scss';
import clsx from 'clsx';

type AvatarProps = {
  className?: string;
};

const Avatar = ({ className }: AvatarProps) => {
  return <div className={clsx(styles.avatar, className)} />;
};

export default Avatar;
