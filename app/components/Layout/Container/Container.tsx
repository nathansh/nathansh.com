import styles from './Container.module.scss';
import clsx from 'clsx';

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  isNarrow?: boolean;
  noPadding?: boolean;
};

const Container = ({
  children,
  className,
  isNarrow,
  noPadding,
}: ContainerProps) => {
  return (
    <div
      className={clsx(styles.container, className, {
        [styles.narrow]: isNarrow,
        [styles.noPadding]: noPadding,
      })}
    >
      {children}
    </div>
  );
};

export default Container;
