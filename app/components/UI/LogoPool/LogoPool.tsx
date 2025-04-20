import Image from 'next/image';
import styles from './LogoPool.module.scss';
import { Company } from '@/types';
import clsx from 'clsx';

type LogoPoolProps = {
  logos: Company[];
};

const LogoPool = ({ logos }: LogoPoolProps) => {
  return (
    <div className={styles.logoPool}>
      {logos.map((logo) => (
        <Image
          className={clsx(styles.logo, {
            [styles.versett]: logo.name === 'Versett',
          })}
          key={logo.name}
          src={logo.logoPath}
          alt={logo.name}
          width={100}
          height={100}
        />
      ))}
    </div>
  );
};

export default LogoPool;
