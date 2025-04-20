import Image from 'next/image';
import styles from './LogoPool.module.scss';

type LogoPoolProps = {
  logos: {
    name: string;
    imagePath: string;
  }[];
};

const LogoPool = ({ logos }: LogoPoolProps) => {
  return (
    <div className={styles.logoPool}>
      {logos.map((logo) => (
        <Image
          className={styles.logo}
          key={logo.name}
          src={logo.imagePath}
          alt={logo.name}
          width={100}
          height={100}
        />
      ))}
    </div>
  );
};

export default LogoPool;
