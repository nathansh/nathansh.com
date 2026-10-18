import { FaEnvelope } from 'react-icons/fa';

import Section from '@/components/Layout/Section';
import ContactMethods, { EMAIL } from '@/components/UI/ContactMethods';
import CopyButton from '@/components/UI/CopyButton';

import styles from './Contact.module.scss';

const Contact = () => {
  return (
    <Section id="contact" title="Contact" meta="Let’s yap">
      <p className={styles.copy}>
        Email is the best way to reach me. Always happy to talk frontend
        architecture, design systems, and agentic engineering.
      </p>

      <p className={styles.address}>
        <FaEnvelope className={styles.icon} aria-hidden="true" />
        <span>{EMAIL}</span>
        <CopyButton text={EMAIL} />
      </p>

      <ContactMethods variant="links" />
    </Section>
  );
};

export default Contact;
