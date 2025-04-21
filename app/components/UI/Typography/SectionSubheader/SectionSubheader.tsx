import styles from './SectionSubheader.module.scss';
import clsx from 'clsx';
type SectionSubheaderProps = {
  children: React.ReactNode;
  className?: string;
};

const SectionSubheader = ({ children, className }: SectionSubheaderProps) => {
  return (
    <h3 className={clsx(styles.sectionSubheader, className)}>{children}</h3>
  );
};

export default SectionSubheader;
