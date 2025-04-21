import styles from './SectionHeader.module.scss';

type SectionHeaderProps = {
  text: string;
};

const SectionHeader = ({ text }: SectionHeaderProps) => {
  return (
    <h2 className={styles.sectionHeader}>
      <span>{text}</span>
    </h2>
  );
};

export default SectionHeader;
