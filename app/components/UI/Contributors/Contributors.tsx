import clsx from 'clsx';
import Image from 'next/image';

import styles from './Contributors.module.scss';

// Who worked on it, like the stacked contributor avatars on a repository: the human on top
// of the agent. The human is the photo in the page's gradient, the agent is a plain circle in
// the gradient, with no mark. The title on each avatar names who it is.
const Contributors = () => (
  <span
    className={styles.contributors}
    role="img"
    aria-label="Contributors: a human and an agent"
  >
    <span className={styles.stack} aria-hidden="true">
      <span
        className={clsx(styles.avatar, styles.human)}
        title="Nathan Shubert-Harbison"
      >
        <Image
          src="/photo.jpg"
          alt=""
          width={40}
          height={40}
          unoptimized
          className={styles.photo}
        />
      </span>
      <span className={clsx(styles.avatar, styles.agent)} title="Claude" />
    </span>
    <span aria-hidden="true">human × agent</span>
  </span>
);

export default Contributors;
