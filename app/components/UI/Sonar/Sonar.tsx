import clsx from 'clsx';

import styles from './Sonar.module.scss';

type SonarProps = {
  // header: a small dot with one faint ring on a slow cycle, quiet enough to stay in view
  // timeline: the live entry's dot, with two rings and a beat
  variant: 'header' | 'timeline';
  // The timeline dot is placed by its entry; the header one sits inline in the text
  className?: string;
};

// The "now" dot: a gradient dot that pings like a sonar. One component, two sizes, so the
// header and the timeline share the same look and motion.
const Sonar = ({ variant, className }: SonarProps) => (
  <span
    className={clsx(styles.sonar, styles[variant], className)}
    aria-hidden="true"
  />
);

export default Sonar;
