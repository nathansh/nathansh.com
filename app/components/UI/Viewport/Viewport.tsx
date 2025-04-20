import styles from './Viewport.module.scss';

const Viewport = ({ children }: { children: React.ReactNode }) => {
  return <div className={styles.viewport}>{children}</div>;
};

export default Viewport;
