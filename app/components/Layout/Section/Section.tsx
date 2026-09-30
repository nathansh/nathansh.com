import clsx from 'clsx';

import styles from './Section.module.scss';

type SectionProps = {
  id: string;
  title: string;
  meta?: string;
  className?: string;
  children: React.ReactNode;
};

const Section = ({ id, title, meta, className, children }: SectionProps) => {
  return (
    <section id={id} className={clsx(styles.section, className)} data-snap>
      <div className={styles.head} data-snap>
        <h2 className={styles.title}>{title}</h2>
        {meta && <span className={styles.meta}>{meta}</span>}
      </div>
      {children}
    </section>
  );
};

export default Section;
