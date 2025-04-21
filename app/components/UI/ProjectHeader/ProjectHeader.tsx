import Image from 'next/image';
import { FaExternalLinkAlt } from 'react-icons/fa';

import styles from './ProjectHeader.module.scss';
import clsx from 'clsx';

type ProjectHeaderProps = {
  title: string;
  url: string;
  logo: string;
  appIconTreatment: boolean;
  className?: string;
};

const ProjectHeader = ({
  title,
  url,
  logo,
  appIconTreatment,
  className,
}: ProjectHeaderProps) => {
  return (
    <div className={clsx(styles.projectHeader, className)}>
      <div className={clsx(styles.logo, appIconTreatment && styles.appIcon)}>
        <Image src={logo} alt={title} width={100} height={100} />
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{title}</h3>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          {url}
          <span className={styles.linkExternal}>
            <FaExternalLinkAlt />
          </span>
        </a>
      </div>
    </div>
  );
};

export default ProjectHeader;
