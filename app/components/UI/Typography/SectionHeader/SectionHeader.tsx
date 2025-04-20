import styles from './SectionHeader.module.scss';

type SectionHeaderProps = {
  children: React.ReactNode;
};

const SectionHeader = ({ children }: SectionHeaderProps) => {
  return <h2 className={styles.sectionHeader}>{children}</h2>;
};

export default SectionHeader;
