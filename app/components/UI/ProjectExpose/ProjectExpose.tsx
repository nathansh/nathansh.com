import Image from 'next/image';
import { Project } from '@/types';
import ProjectHeader from '@/components/UI/ProjectHeader';
import ToolBadges from '@/components/Containers/ToolBadges';

import styles from './ProjectExpose.module.scss';
import clsx from 'clsx';

type ProjectExposeProps = {
  project: Project;
  className?: string;
};

const ProjectExpose = ({ project, className }: ProjectExposeProps) => {
  return (
    <div className={clsx(styles.projectExpose, className)}>
      <div className={styles.header}>
        <ProjectHeader
          title={project.name}
          url={project.link}
          logo={project.logo}
          appIconTreatment={!!project.appTreatment}
        />
        <ToolBadges tools={project.tools} />
      </div>
      <div className={styles.content}>{project.info}</div>
      <div className={styles.imagery}>
        {project.images.map((image) => (
          <Image
            src={image}
            width={800}
            height={1734}
            className={clsx(styles.image, {
              [styles.appTreatment]: project.appTreatment,
            })}
            alt={project.name}
            key={image}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectExpose;
