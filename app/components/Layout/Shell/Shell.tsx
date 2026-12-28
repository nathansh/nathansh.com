import styles from './Shell.module.scss';

const Shell = ({ children }: { children: React.ReactNode }) => {
  return <div className={styles.shell}>{children}</div>;
};

export default Shell;
