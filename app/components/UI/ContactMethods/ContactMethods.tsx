import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import styles from './ContactMethods.module.scss';

const ContactMethods = () => {
  return (
    <div className={styles.contactMethods}>
      <a
        href="mailto:hello@nathansh.com"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.item}
      >
        <FaEnvelope className={styles.icon} />
        hello@nathansh.com
      </a>
      <a
        href="https://www.linkedin.com/in/nathanshubertharbison/"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.item}
      >
        <FaLinkedin className={styles.icon} />
        LinkedIn
      </a>
      <a
        href="https://github.com/nathansh"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.item}
      >
        <FaGithub className={styles.icon} />
        GitHub
      </a>
    </div>
  );
};

export default ContactMethods;
