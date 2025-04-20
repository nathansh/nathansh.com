import clsx from 'clsx';

import styles from './Intro.module.scss';

const Intro = () => {
  return (
    <div>
      <h1 className={clsx(styles.title)}>
        <span aria-hidden="true" className={clsx(styles.execute)}>
          ./
        </span>
        nathan.sh
      </h1>
      <p className={clsx(styles.tagline)}>
        I create scalable design systems and clean, user-friendly interfaces to
        help teams build cohesive, high-quality products for humans.
      </p>
    </div>
  );
};

export default Intro;
