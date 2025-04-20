import styles from './SectionSubheader.module.scss';

type SectionSubheaderProps = {
  children: React.ReactNode;
};

const SectionSubheader = ({ children }: SectionSubheaderProps) => {
  return <h3 className={styles.sectionSubheader}>{children}</h3>;
};

export default SectionSubheader;
