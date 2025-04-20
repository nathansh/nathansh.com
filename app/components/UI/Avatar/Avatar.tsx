import Image from 'next/image';
import clsx from 'clsx';
import styles from './Avatar.module.scss';

type AvatarProps = {
  className?: string;
};

const Avatar = ({ className }: AvatarProps) => {
  return (
    <div className={clsx(styles.avatar, className)}>
      <div className={styles.photoContainer}>
        <Image
          src="/photo.jpg"
          alt="Avatar"
          width={160}
          height={160}
          className={styles.photo}
        />
      </div>
    </div>
  );
};

export default Avatar;
