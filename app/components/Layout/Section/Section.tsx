import styles from './Section.module.scss';
import clsx from 'clsx';

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  isNarrow?: boolean;
  noPadding?: boolean;
  noPaddingX?: boolean;
  noPaddingY?: boolean;
};

const Section = ({
  children,
  className,
  isNarrow,
  noPadding,
  noPaddingX,
  noPaddingY,
}: SectionProps) => {
  return (
    <div
      className={clsx(styles.section, className, {
        [styles.narrow]: isNarrow,
        [styles.noPadding]: noPadding,
        [styles.noPaddingX]: noPaddingX,
        [styles.noPaddingY]: noPaddingY,
      })}
    >
      {children}
    </div>
  );
};

export default Section;
