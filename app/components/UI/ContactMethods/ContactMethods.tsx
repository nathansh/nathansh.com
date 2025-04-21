import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import clsx from 'clsx';

import styles from './ContactMethods.module.scss';

interface ContactMethodsProps {
  hasLabels?: boolean;
  layout?: 'vertical' | 'horizontal';
  className?: string;
}

const ContactMethods = ({
  hasLabels = true,
  layout = 'horizontal',
  className,
}: ContactMethodsProps) => {
  return (
    <div
      className={clsx(styles.contactMethods, className, {
        [styles.vertical]: layout === 'vertical',
      })}
    >
      <a
        href="mailto:hello@nathansh.com"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.item}
      >
        <FaEnvelope className={styles.icon} />
        {hasLabels && 'hello@nathansh.com'}
      </a>
      <a
        href="https://www.linkedin.com/in/nathanshubertharbison/"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.item}
      >
        <FaLinkedin className={styles.icon} />
        {hasLabels && 'LinkedIn'}
      </a>
      <a
        href="https://github.com/nathansh"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.item}
      >
        <FaGithub className={styles.icon} />
        {hasLabels && 'GitHub'}
      </a>
    </div>
  );
};

export default ContactMethods;
